# API Documentation

## Base URL
- Development: `http://localhost:5000/api`
- Production: `https://api.yourdomain.com/api`

## Authentication

All endpoints (except auth endpoints) require JWT token in header:
```
Authorization: Bearer <your_jwt_token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "status": 400,
  "message": "Error description"
}
```

## Endpoints

### Authentication

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "9876543210",
  "password": "securePassword123",
  "confirmPassword": "securePassword123"
}

Response: 201
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user_id",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response: 200
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... }
}
```

### Products

#### Get All Products
```
GET /products?category=aari_materials&minPrice=100&maxPrice=5000&page=1&limit=10

Response: 200
{
  "success": true,
  "products": [ ... ],
  "pagination": {
    "total": 50,
    "page": 1,
    "pages": 5
  }
}
```

#### Get Product Details
```
GET /products/:id

Response: 200
{
  "success": true,
  "product": { ... }
}
```

#### Create Product (Admin only)
```
POST /products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Aari Kit",
  "description": "Complete aari embroidery kit",
  "category": "aari_materials",
  "price": 2999,
  "stock": 50,
  "images": [
    {
      "url": "https://example.com/image.jpg",
      "publicId": "public_id"
    }
  ],
  "sku": "AARI-001"
}

Response: 201
{ "success": true, "product": { ... } }
```

#### Update Product (Admin only)
```
PUT /products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "price": 3499,
  "stock": 45
}

Response: 200
{ "success": true, "product": { ... } }
```

#### Delete Product (Admin only)
```
DELETE /products/:id
Authorization: Bearer <token>

Response: 200
{ "success": true, "message": "Product deleted" }
```

### Classes

#### Get All Classes
```
GET /classes?category=baking&page=1&limit=10

Response: 200
{
  "success": true,
  "classes": [ ... ],
  "pagination": { ... }
}
```

#### Get Class Details
```
GET /classes/:id

Response: 200
{
  "success": true,
  "class": { ... }
}
```

#### Create Class (Instructor/Admin only)
```
POST /classes
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Advanced Baking",
  "description": "Learn advanced baking techniques",
  "category": "baking",
  "price": 2999,
  "maxStudents": 20,
  "startDate": "2024-06-01T10:00:00Z",
  "endDate": "2024-07-01T10:00:00Z",
  "classMode": "online",
  "materials": ["Flour", "Eggs", "Butter"]
}

Response: 201
{ "success": true, "class": { ... } }
```

#### Enroll in Class
```
POST /classes/:id/enroll
Authorization: Bearer <token>

Response: 200
{ "success": true, "message": "Successfully enrolled in class" }
```

### Cart

#### Get Cart
```
GET /cart
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "cart": {
    "items": [ ... ],
    "classes": [ ... ],
    "cartTotal": 5998
  }
}
```

#### Add to Cart
```
POST /cart/add-product
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product_id",
  "quantity": 2
}

Response: 200
{ "success": true, "cart": { ... } }
```

#### Remove from Cart
```
DELETE /cart/remove-product/:productId
Authorization: Bearer <token>

Response: 200
{ "success": true, "cart": { ... } }
```

#### Clear Cart
```
DELETE /cart/clear
Authorization: Bearer <token>

Response: 200
{ "success": true, "message": "Cart cleared" }
```

### Orders

#### Create Order
```
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "product": "product_id",
      "quantity": 2,
      "price": 2999,
      "total": 5998
    }
  ],
  "shippingAddress": {
    "fullName": "John Doe",
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phoneNumber": "9876543210"
  },
  "orderSummary": {
    "subtotal": 5998,
    "shippingCost": 0,
    "tax": 0,
    "discount": 0,
    "total": 5998
  }
}

Response: 201
{
  "success": true,
  "order": { ... }
}
```

#### Get User Orders
```
GET /orders
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "orders": [ ... ]
}
```

#### Get Order Details
```
GET /orders/:id
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "order": { ... }
}
```

### Payments

#### Create Razorpay Order
```
POST /payments/create-order
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "ORD-12345",
  "amount": 5998
}

Response: 200
{
  "success": true,
  "razorpayOrderId": "order_id",
  "amount": 599800,
  "currency": "INR",
  "keyId": "rzp_test_xxxxx"
}
```

#### Verify Payment
```
POST /payments/verify-payment
Authorization: Bearer <token>
Content-Type: application/json

{
  "razorpayOrderId": "order_id",
  "razorpayPaymentId": "pay_id",
  "razorpaySignature": "signature",
  "orderId": "ORD-12345"
}

Response: 200
{
  "success": true,
  "message": "Payment verified successfully",
  "order": { ... }
}
```

### User

#### Get Profile
```
GET /users/profile
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "user": { ... }
}
```

#### Update Profile
```
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Doe",
  "address": {
    "street": "456 Oak Ave",
    "city": "Los Angeles",
    "state": "CA"
  }
}

Response: 200
{ "success": true, "user": { ... } }
```

#### Add to Wishlist
```
POST /users/wishlist/add/:productId
Authorization: Bearer <token>

Response: 200
{ "success": true, "message": "Added to wishlist" }
```

### Admin

#### Dashboard Statistics
```
GET /admin/dashboard
Authorization: Bearer <token> (Admin only)

Response: 200
{
  "success": true,
  "statistics": {
    "totalOrders": 150,
    "totalRevenue": 450000,
    "totalProducts": 200,
    "totalClasses": 50,
    "totalUsers": 1200
  }
}
```

#### Get All Orders
```
GET /admin/all?status=pending&page=1&limit=10
Authorization: Bearer <token> (Admin only)

Response: 200
{
  "success": true,
  "orders": [ ... ],
  "pagination": { ... }
}
```

#### Update Order Status
```
PUT /orders/:id/status
Authorization: Bearer <token> (Admin only)
Content-Type: application/json

{
  "status": "shipped",
  "trackingNumber": "TRACK123",
  "notes": "Order has been shipped"
}

Response: 200
{ "success": true, "order": { ... } }
```

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Missing/Invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error |

## Rate Limiting

API endpoints are rate limited:
- 100 requests per 15 minutes per IP
- 1000 requests per hour for authenticated users

## Pagination

Default: 10 items per page
Max: 100 items per page

Query parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
