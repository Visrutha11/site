# E-Commerce Platform - Admin & Data Management Guide

## Overview

This guide covers the detailed class syllabi, product catalog, admin management features, and how to populate the database with seed data.

---

## Database Seeding

### Quick Start

The platform comes with pre-built sample data for all products and classes. To load this data into your database:

```bash
cd backend
npm run seed
```

This will populate your MongoDB database with:
- **52+ Products** across 7 categories
- **5 Classes** across 4 categories with detailed syllabi
- All with realistic pricing, descriptions, and learning outcomes

### What Gets Seeded

#### Products (7 Categories, 19 Items)

**1. Aari Materials**
- Premium Aari Embroidery Kit - Beginner (₹2,499)
- Aari Needle Set - Professional Grade (₹599)
- Aari Fabric Bundle (₹1,699)

**2. Brooch Making Materials**
- Brooch Making Starter Kit (₹1,199)
- Premium Brooch Pin Backs - Pack of 50 (₹499)

**3. Paper Flowers**
- Paper Flower Creation Set - Deluxe (₹1,599)
- Premium Colored Paper Bundle (₹749)

**4. Mehendi Materials**
- Pure Natural Mehendi Powder - 100g (₹399)
- Mehendi Application Kit - Professional (₹999)
- Mehendi Design Stencils - Set of 20 (₹549)

**5. Baking Tools**
- 30-Piece Professional Baking Set (₹3,999)
- Silicone Baking Mats - Pack of 4 (₹699)
- Cake Decorating Piping Set - 48 Nozzles (₹1,299)

**6. Masala Products**
- Homemade Spice Mix - Garam Masala Premium (₹499)
- Organic Turmeric Powder - 500g (₹299)
- Chai Spice Blend - Handmade Mix (₹599)

**7. Home Care Products**
- Natural Cleaning Solution - Multi-Purpose (₹299)
- Organic Herbal Room Freshener - Pack of 3 (₹499)

#### Classes (4 Categories, 5 Classes with Complete Syllabi)

**1. Aari Work**
- **Beginner Class**: 4-week fundamentals course with basic stitches
- **Advanced Class**: 8-week professional-level training with business development

**2. Baking**
- **Basics Class**: 4-week introduction to baking fundamentals
- **Advanced Decorating Class**: 9-week professional cake decorating course

**3. Mixology**
- **Basics Class**: 4-week introduction to cocktails and mixing techniques

**4. Craft Workshops**
- **DIY Basics**: 2-week starter workshop covering multiple craft techniques

---

## Detailed Syllabus Structure

Each class contains a detailed week-by-week syllabus with the following structure:

### Aari Work - Beginner (4 Weeks)

**Week 1: Introduction to Aari Embroidery**
- History and cultural significance
- Tools and equipment overview
- Workspace ergonomic setup
- Learning Outcomes: Understand history, identify tools, set up workspace

**Week 2: Basic Stitches and Techniques**
- Running stitch foundation
- Backstitch technique
- Tension control and rhythm
- Learning Outcomes: Master basic stitches, understand tension control

**Week 3: Decorative Stitches**
- French knots and beads
- Chain stitch variations
- Combining multiple stitches for patterns
- Learning Outcomes: Create dimensional effects, master variations

**Week 4: First Project - Simple Design**
- Simple design selection
- Project execution from start to finish
- Finishing and presentation techniques
- Learning Outcomes: Complete first piece independently

### Aari Work - Advanced (8 Weeks)

**Weeks 1-3:** Advanced techniques, premium materials, speed development
**Weeks 4-6:** Commercial projects, customization, business planning
**Weeks 7-8:** High-value bridal pieces, certification, portfolio building

### Baking - Basics (4 Weeks)

**Week 1: Baking Fundamentals**
- Ingredient roles and functions
- Precise measurement techniques
- Baking terminology

**Week 2: Simple Breads and Rolls**
- Dough making and kneading
- Fermentation and yeast management
- Baking and cooling techniques

**Week 3: Cakes and Cupcakes**
- Cake mixing methods
- Fluffy cupcake creation
- Basic frosting and decoration

**Week 4: Cookies and Pastries**
- Cookie chemistry and textures
- Simple pastry dough techniques
- Complete baking projects

### Baking - Advanced Cake Decorating (9 Weeks)

**Week 1-3:** Professional frostings, piping techniques, fondant work
**Week 4-6:** Wedding cakes, themed cakes, advanced piping
**Week 7-9:** Professional projects, business development, certification

### Mixology - Basics (4 Weeks)

**Week 1:** Spirit education and bar terminology
**Week 2:** Basic mixing techniques (shaking, stirring, building)
**Week 3:** Classic cocktails (Margarita, Mojito, Cosmopolitan)
**Week 4:** Presentation, garnishing, and professional service

### Craft Workshops - DIY Basics (2 Weeks)

**Week 1:** Materials overview, basic techniques, workspace setup
**Week 2:** Painting, collage creation, simple sculpture projects

---

## Admin Dashboard Features

### 1. Dashboard Overview

**GET** `/api/admin/dashboard`

Returns comprehensive statistics:
- Total products, classes, users, and orders
- Total revenue and pending orders
- Top 5 best-selling products with revenue
- Category-wise sales breakdown

Example Response:
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalProducts": 19,
      "totalClasses": 5,
      "totalUsers": 150,
      "totalOrders": 245,
      "totalRevenue": 485320,
      "todayOrders": 12,
      "pendingOrders": 8
    },
    "topProducts": [
      {
        "_id": "product_id",
        "totalSold": 45,
        "revenue": 44955,
        "productDetails": [{"name": "30-Piece Professional Baking Set"}]
      }
    ],
    "categorySales": [
      {
        "_id": "baking_tools",
        "totalSold": 250,
        "revenue": 124500
      }
    ]
  }
}
```

### 2. Product Management

#### List Products
**GET** `/api/admin/products?category=baking_tools&inStock=true&page=1&limit=10`

Parameters:
- `category`: Filter by product category
- `inStock`: Filter by stock status (true/false)
- `search`: Search by name or description
- `page`, `limit`: Pagination

#### Create Product
**POST** `/api/admin/products`

```json
{
  "name": "Premium Baking Set",
  "category": "baking_tools",
  "price": 4999,
  "discountPrice": 3999,
  "stock": 25,
  "description": "Complete professional baking tool collection",
  "sku": "BAKE-SET-001"
}
```

#### Update Product
**PUT** `/api/admin/products/:id`

```json
{
  "price": 4499,
  "stock": 20,
  "discountPrice": 3499
}
```

#### Delete Product
**DELETE** `/api/admin/products/:id`

---

### 3. Order Management

#### List All Orders
**GET** `/api/admin/orders?status=pending&page=1&limit=10&startDate=2024-01-01&endDate=2024-12-31`

Parameters:
- `status`: Order status (pending, confirmed, processing, shipped, delivered, cancelled)
- `userId`: Filter by specific user
- `startDate`, `endDate`: Date range filter
- `page`, `limit`: Pagination

Example Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "order_id",
      "orderId": "ORD-2024-001",
      "user": {
        "_id": "user_id",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john@example.com",
        "phoneNumber": "+91-9999999999"
      },
      "items": [...],
      "orderSummary": {
        "subtotal": 4999,
        "shipping": 100,
        "tax": 900,
        "discount": 0,
        "total": 5999
      },
      "orderStatus": "pending",
      "paymentStatus": "completed",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 245,
    "pages": 25,
    "currentPage": 1
  }
}
```

#### Get Order Details
**GET** `/api/admin/orders/:id`

Returns full order details with populated product information and user data.

#### Update Order Status
**PUT** `/api/admin/orders/:id/status`

```json
{
  "orderStatus": "shipped",
  "trackingNumber": "TRACK123456789"
}
```

Valid statuses: `pending`, `confirmed`, `processing`, `shipped`, `delivered`, `cancelled`

---

### 4. User Management

#### List All Users
**GET** `/api/admin/users?role=customer&search=john&page=1&limit=10`

Parameters:
- `role`: Filter by role (customer, instructor, admin)
- `search`: Search by name or email
- `page`, `limit`: Pagination

#### Update User Role
**PUT** `/api/admin/users/:id/role`

```json
{
  "role": "instructor"
}
```

Valid roles: `customer`, `instructor`, `admin`

---

### 5. Analytics & Reports

#### Revenue Analytics
**GET** `/api/admin/analytics/revenue?groupBy=day&startDate=2024-01-01&endDate=2024-12-31`

Parameters:
- `groupBy`: Group by `day`, `week`, or `month`
- `startDate`, `endDate`: Date range

Example Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "2024-01-15",
      "totalRevenue": 45230,
      "totalOrders": 12,
      "averageOrderValue": 3769
    },
    {
      "_id": "2024-01-16",
      "totalRevenue": 52100,
      "totalOrders": 15,
      "averageOrderValue": 3473
    }
  ]
}
```

#### Purchase Analytics by User
**GET** `/api/admin/analytics/purchases?limit=10`

Returns top customers with:
- Total amount spent
- Number of orders
- Average order value
- User email and name

---

## Admin API Endpoint Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Get dashboard statistics |
| GET | `/api/admin/products` | List all products |
| POST | `/api/admin/products` | Create new product |
| PUT | `/api/admin/products/:id` | Update product |
| DELETE | `/api/admin/products/:id` | Delete product |
| GET | `/api/admin/orders` | List all orders |
| GET | `/api/admin/orders/:id` | Get order details |
| PUT | `/api/admin/orders/:id/status` | Update order status |
| GET | `/api/admin/users` | List all users |
| PUT | `/api/admin/users/:id/role` | Update user role |
| GET | `/api/admin/analytics/revenue` | Get revenue analytics |
| GET | `/api/admin/analytics/purchases` | Get purchase analytics |

---

## How to Use the Platform

### 1. Seed Database (First Time)

```bash
cd backend
npm run seed
```

### 2. Start the Application

```bash
# Development mode
docker-compose up

# Or manually
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm start
```

### 3. Create Admin Account

Use the `/api/auth/register` endpoint to create an account, then use the admin API to update the user role to `admin`:

```bash
# Using the admin API (requires admin auth)
PUT /api/admin/users/:userId/role
{
  "role": "admin"
}
```

### 4. Access Admin Dashboard

Once logged in as admin, access the admin dashboard at `/admin` (frontend implementation required).

### 5. Manage Products

```bash
# Add a new product
POST /api/admin/products
{
  "name": "New Product",
  "category": "baking_tools",
  "price": 1999,
  "stock": 50
}

# Update product stock and pricing
PUT /api/admin/products/{productId}
{
  "price": 1799,
  "stock": 35
}

# Delete product
DELETE /api/admin/products/{productId}
```

### 6. Monitor Orders

```bash
# View all orders
GET /api/admin/orders

# Get specific order details
GET /api/admin/orders/{orderId}

# Update order status when shipped
PUT /api/admin/orders/{orderId}/status
{
  "orderStatus": "shipped",
  "trackingNumber": "TRACK123"
}
```

### 7. Analyze Sales Data

```bash
# Daily revenue report
GET /api/admin/analytics/revenue?groupBy=day

# Monthly revenue report
GET /api/admin/analytics/revenue?groupBy=month

# Top customers
GET /api/admin/analytics/purchases?limit=20
```

---

## Class Management

While classes are pre-seeded with detailed syllabi, you can create additional classes:

**POST** `/api/classes`

```json
{
  "title": "Advanced Aari Work - Level 2",
  "category": "aari_work",
  "description": "Take your aari skills to the next level",
  "price": 3999,
  "maxStudents": 15,
  "skillLevel": "intermediate",
  "startDate": "2024-07-01T00:00:00Z",
  "endDate": "2024-08-15T00:00:00Z",
  "schedule": {
    "daysOfWeek": ["Monday", "Wednesday", "Friday"],
    "startTime": "14:00",
    "endTime": "16:30"
  },
  "materials": ["Aari needle", "Premium fabric", "Silk threads"],
  "syllabus": [
    {
      "week": 1,
      "topic": "Advanced Techniques",
      "description": "Master complex embroidery patterns",
      "learningOutcomes": ["Learn complex patterns", "Speed development"],
      "subtopics": [
        {
          "title": "Complex Patterns",
          "description": "Understanding intricate designs",
          "duration": 60
        }
      ]
    }
  ]
}
```

---

## Frontend Implementation Checklist

While the backend API is complete, the frontend needs implementation for:

- [ ] Admin Dashboard component
- [ ] Product management page (list, add, edit, delete)
- [ ] Order management page (list, details, status update)
- [ ] User management page
- [ ] Analytics dashboard with charts
- [ ] Admin authentication and role checking
- [ ] Responsive admin interface

---

## Notes

- All prices are in Indian Rupees (₹)
- Product stock is tracked and updated when orders are placed
- All classes can be customized with your own content
- Admin endpoints require JWT authentication and admin role
- The seed data is safe to run multiple times (uses insertMany with unique SKUs)

For more information, see the main `README.md` and `API.md` files.
