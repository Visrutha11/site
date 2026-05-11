# Project Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer                            │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Web Browser  │  │  Mobile Web  │  │   PWA App    │     │
│  │   (React)    │  │   (React)    │  │   (React)    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼ HTTP/HTTPS
┌─────────────────────────────────────────────────────────────┐
│                   CDN / Load Balancer                        │
│              (Google Cloud Load Balancer)                   │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
    Frontend          Backend API         Static Assets
    (Nginx)         (Express.js)          (Cloud Storage)
    Cluster          Cluster                 CDN
    (K8s)            (K8s)                 (Cloud CDN)
```

## Kubernetes Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  GKE Cluster                            │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │          Namespace: ecommerce                    │  │
│  ├──────────────────────────────────────────────────┤  │
│  │                                                  │  │
│  │  Frontend Pods (3)    Backend Pods (3)          │  │
│  │  ┌──────────────┐    ┌──────────────┐          │  │
│  │  │   Nginx      │    │  Express.js  │          │  │
│  │  │  Container   │    │  Container   │          │  │
│  │  └──────────────┘    └──────────────┘          │  │
│  │                                                  │  │
│  │  Service: frontend-service (LoadBalancer)      │  │
│  │  Service: backend-service (ClusterIP)          │  │
│  │                                                  │  │
│  │  HPA: Auto-scale based on CPU/Memory            │  │
│  │  Network Policy: Inter-pod communication        │  │
│  │  Pod Disruption Budget: High availability       │  │
│  │                                                  │  │
│  └──────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Data Flow

```
User Request
    │
    ▼ HTTPS
┌─────────────────┐
│  Load Balancer  │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
Frontend   Backend
 (Nginx)   (Express)
    │         │
    │    ┌────┴─────────┐
    │    ▼              ▼
    │  JWT Auth    Database
    │  │           Query/Update
    │  │           ◄─┐
    │  │              │
    │  └─────┬────────┘
    │        ▼
    │    Payment    Cache    SMS/Email
    │    Gateway   (Redis)  Services
    │    │         │        │
    │    └─┬───────┴────────┘
    │      │
    └──────┴─────────┐
                     ▼
                  JSON Response
                     │
                     ▼
              Browser Rendering
```

## Database Schema

```
Users
├── id (ObjectId)
├── firstName
├── lastName
├── email
├── phoneNumber
├── password (hashed)
├── role (customer, instructor, admin)
├── address
├── profilePicture
├── enrolledClasses [ClassId]
├── wishlist [ProductId]
├── isEmailVerified
├── isPhoneVerified
└── timestamps

Products
├── id (ObjectId)
├── name
├── description
├── category
├── price
├── discountPrice
├── stock
├── images []
├── rating
├── reviews []
├── sku
├── weight
├── dimensions
├── isActive
├── createdBy (UserId)
└── timestamps

Classes
├── id (ObjectId)
├── title
├── description
├── category
├── instructor (UserId)
├── price
├── discountPrice
├── maxStudents
├── enrolledStudents [UserId]
├── startDate
├── endDate
├── duration
├── schedule
├── classMode
├── location
├── materials []
├── syllabus []
├── image
├── rating
├── reviews []
├── isActive
└── timestamps

Orders
├── id (ObjectId)
├── orderId (unique)
├── user (UserId)
├── items []
│   ├── product (ProductId)
│   ├── quantity
│   └── price
├── shippingAddress
├── orderSummary
├── paymentMethod
├── paymentStatus
├── paymentDetails
├── orderStatus
├── trackingNumber
├── statusHistory []
├── notes
├── estimatedDelivery
├── deliveredAt
└── timestamps

Carts
├── id (ObjectId)
├── user (UserId)
├── items []
│   ├── product (ProductId)
│   ├── quantity
│   └── price
├── classes []
│   └── class (ClassId)
├── cartTotal
└── timestamps
```

## CI/CD Pipeline

```
Push to GitHub
    │
    ├─▶ Build Stage
    │   ├─ Install dependencies
    │   ├─ Lint code
    │   └─ Run tests
    │
    ├─▶ Security Stage
    │   ├─ Dependency scan
    │   ├─ SAST analysis
    │   └─ CVE check
    │
    ├─▶ Docker Build Stage
    │   ├─ Build backend image
    │   ├─ Build frontend image
    │   ├─ Push to GCR
    │
    ├─▶ Deploy Stage (Main branch only)
    │   ├─ Get GKE credentials
    │   ├─ Deploy to Kubernetes
    │   ├─ Rolling update
    │   ├─ Health checks
    │   └─ Smoke tests
```

## Component Architecture

### Frontend

```
App.js
├── Router
│   ├── HomePage
│   ├── ProductsPage
│   │   ├── ProductList
│   │   ├── ProductCard
│   │   ├── Filters
│   │   └── Pagination
│   ├── ProductDetailPage
│   ├── ClassesPage
│   ├── ClassDetailPage
│   ├── CartPage
│   ├── CheckoutPage
│   ├── OrdersPage
│   ├── LoginPage
│   ├── RegisterPage
│   └── AdminDashboard
│       ├── ProductManagement
│       ├── OrderManagement
│       ├── UserManagement
│       ├── ClassManagement
│       └── Analytics
│
├── Store (Redux)
│   ├── Auth Slice
│   ├── Product Slice
│   ├── Cart Slice
│   └── User Slice
│
├── Services
│   ├── authService
│   ├── productService
│   ├── classService
│   ├── orderService
│   └── paymentService
│
└── Hooks
    ├── useAuth
    ├── useCart
    ├── useFetch
    └── useForm
```

### Backend

```
server.js
├── Middleware
│   ├── Authentication (JWT)
│   ├── Authorization (Roles)
│   ├── Error Handling
│   ├── Request Logging
│   ├── CORS
│   └── Rate Limiting
│
├── Routes
│   ├── /auth
│   ├── /products
│   ├── /classes
│   ├── /cart
│   ├── /orders
│   ├── /payments
│   ├── /users
│   └── /admin
│
├── Controllers
│   ├── Auth Controller
│   ├── Product Controller
│   ├── Class Controller
│   ├── Order Controller
│   └── Admin Controller
│
├── Models
│   ├── User
│   ├── Product
│   ├── Class
│   ├── Order
│   └── Cart
│
├── Services
│   ├── Payment Service (Razorpay)
│   ├── Email Service (Nodemailer)
│   ├── SMS Service (Twilio)
│   ├── File Service (Cloudinary)
│   └── Auth Service (JWT)
│
└── Config
    ├── Database Connection
    ├── Environment Variables
    └── External Services
```

## Deployment Topology

```
Public Internet
       │
       ▼
┌──────────────────────────┐
│  Domain / DNS            │
│  (yourdomain.com)        │
└───────────┬──────────────┘
            │
            ▼
┌──────────────────────────┐
│  SSL Certificate         │
│  (Google Managed)        │
└───────────┬──────────────┘
            │
            ▼
┌──────────────────────────┐
│  Load Balancer           │
│  (GCP Load Balancer)     │
└───────────┬──────────────┘
            │
        ┌───┴───┐
        ▼       ▼
    ┌─────┐ ┌─────┐
    │ GKE │ │ GKE │  (Multi-Zone)
    └──┬──┘ └──┬──┘
       │       │
    ┌──┴───┬───┴──┐
    ▼      ▼      ▼
  Pods   Pods   Pods
  │      │      │
  └──────┴──────┘
        │
        ▼
┌──────────────────────┐
│  MongoDB Atlas       │
│  (Multi-Region)      │
└─────────────────────┘
```

## API Communication Flow

```
Client
  │
  ├─ Request: GET /api/products?category=baking
  │                    │
  │                    ▼
  │         Load Balancer routes to backend pod
  │                    │
  │                    ▼
  │         Express middleware chain
  │                    │
  │         ┌──────────┼──────────┐
  │         ▼          ▼          ▼
  │      CORS      Logging    Parsing
  │         │          │          │
  │         └──────────┼──────────┘
  │                    │
  │                    ▼
  │           Route: /api/products
  │                    │
  │                    ▼
  │          Product Controller
  │                    │
  │         ┌──────────┴──────────┐
  │         │    Build Filter     │
  │         │    Query Database   │
  │         │    Format Response  │
  │         └──────────┬──────────┘
  │                    │
  │                    ▼
  │           JSON Response
  │                    │
  └────────────────────┘
```

## Scalability Strategy

1. **Horizontal Scaling**: Auto-scale pods based on CPU/memory
2. **Vertical Scaling**: Increase pod resources if needed
3. **Database Scaling**: Read replicas and connection pooling
4. **Caching**: Redis for frequently accessed data
5. **CDN**: Static assets delivered via CDN
6. **Rate Limiting**: Prevent abuse and manage traffic
7. **Load Balancing**: Distribute traffic evenly
8. **Monitoring**: Track performance and identify bottlenecks

## Disaster Recovery

1. **Backup Strategy**: Daily automated MongoDB backups
2. **Multi-Region**: Deploy across multiple regions
3. **Health Checks**: Automatic pod restart on failure
4. **State Management**: Stateless design for easy recovery
5. **DNS Failover**: Automatic failover to backup regions
6. **Documentation**: Complete runbooks for recovery

This architecture ensures:
- ✅ High Availability (99.9% uptime target)
- ✅ Scalability (handle traffic spikes)
- ✅ Security (encrypted data, secure APIs)
- ✅ Reliability (redundancy and backups)
- ✅ Performance (optimized queries and caching)
- ✅ Maintainability (clear separation of concerns)
