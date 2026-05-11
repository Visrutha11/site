# E-Commerce and Training Platform

A modern, scalable e-commerce and training platform built with MERN stack, deployed on Google Cloud with Kubernetes.

## Features

### Products & Shopping
- Browse handmade products (Aari materials, Brooch making, Paper flowers, Mehendi materials, Baking tools, Masala products, Home care)
- Advanced filtering and search
- Shopping cart and wishlist
- Product reviews and ratings
- Secure checkout with Razorpay payment integration

### Training & Classes
- Online and offline class scheduling
- Multiple training categories (Aari work, Mixology, Baking, Craft workshops)
- Class enrollment management
- Student progress tracking
- Instructor dashboard

### User Management
- User registration and authentication (JWT)
- Email verification
- Profile management
- Order history tracking
- Class enrollment management

### Order Management
- Order tracking with real-time updates
- SMS/WhatsApp notifications (Twilio integration)
- Order history and status tracking
- Admin order management panel
- Estimated delivery dates

### Admin Dashboard
- Product management
- Class management
- Order analytics and tracking
- User management
- Revenue analytics
- Platform statistics

## Technology Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT
- **Payment**: Razorpay
- **File Storage**: Cloudinary
- **Email**: Nodemailer
- **SMS/WhatsApp**: Twilio

### Frontend
- **Framework**: React 18
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **UI Components**: Material Tailwind
- **Forms**: Formik & Yup

### DevOps & Deployment
- **Containerization**: Docker
- **Orchestration**: Kubernetes (Google GKE)
- **Cloud**: Google Cloud Platform (GCP)
- **CI/CD**: GitHub Actions
- **Database**: MongoDB Atlas

## Project Structure

```
ecommerce-platform/
├── backend/
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Auth, error handling
│   │   ├── services/        # Payment, SMS services
│   │   ├── config/          # Database config
│   │   └── server.js        # Entry point
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service
│   │   ├── store/          # Redux store
│   │   ├── hooks/          # Custom hooks
│   │   └── App.js          # Root component
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── k8s/
│   ├── deployment.yaml     # K8s deployments
│   └── network-policy.yaml # Network policies
├── .github/workflows/
│   ├── deploy.yml          # CI/CD pipeline
│   └── security.yml        # Security scans
└── docker-compose.yml      # Local development
```

## Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- Git
- Google Cloud Account (for deployment)

### Local Development with Docker

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ecommerce-platform.git
cd ecommerce-platform
```

2. Create environment files:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Configure the environment variables:
```bash
# backend/.env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

4. Start with Docker Compose:
```bash
docker-compose up
```

Application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

### Local Development (Without Docker)

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend (in another terminal):**
```bash
cd frontend
npm install
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Classes
- `GET /api/classes` - Get all classes
- `GET /api/classes/:id` - Get class details
- `POST /api/classes` - Create class (Instructor/Admin)
- `POST /api/classes/:id/enroll` - Enroll in class

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status (Admin)

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify-payment` - Verify payment

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add-product` - Add to cart
- `DELETE /api/cart/remove-product/:productId` - Remove from cart

## Deployment to Google Cloud

### Prerequisites
- Google Cloud Project
- GKE Cluster
- Docker registry access

### Steps

1. Set up GCP Project:
```bash
gcloud init
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

2. Create GKE Cluster:
```bash
gcloud container clusters create ecommerce-cluster \
  --zone us-central1-a \
  --num-nodes 3 \
  --machine-type n1-standard-2
```

3. Create MongoDB Atlas Cluster:
- Go to MongoDB Atlas
- Create a new cluster
- Get connection string

4. Configure GitHub Secrets:
```
GCP_PROJECT_ID
GCP_SA_KEY (Service Account JSON)
GKE_CLUSTER_NAME
RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
```

5. Push to main branch to trigger deployment:
```bash
git push origin main
```

## Monitoring & Logging

- **Google Cloud Logging**: All container logs
- **Google Cloud Monitoring**: Metrics and dashboards
- **Kubernetes Dashboard**: Cluster monitoring

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## Security

- JWT-based authentication
- Input validation with express-validator
- SQL injection prevention (MongoDB)
- CORS protection
- Helmet.js for security headers
- Rate limiting on API endpoints
- Secrets management via environment variables

## Performance Optimization

- Database indexing
- Redis caching (optional)
- CDN for static assets
- Image optimization with Cloudinary
- Nginx compression
- Kubernetes HPA for auto-scaling

## Troubleshooting

### Common Issues

**Database Connection Error:**
- Verify MongoDB URI in .env
- Check MongoDB Atlas network access rules

**Payment Gateway Error:**
- Verify Razorpay credentials
- Check API keys are active

**Docker Build Failures:**
- Clear Docker cache: `docker system prune -a`
- Rebuild images: `docker-compose build --no-cache`

## License

MIT License - see LICENSE file for details

## Support

For support, email support@yourdomain.com or open an issue on GitHub.

## Roadmap

- [ ] SMS/WhatsApp notifications (Twilio)
- [ ] Payment gateway variations
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Instructor commission system
- [ ] Student progress tracking
- [ ] Certificate generation
