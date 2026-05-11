# Installation & Setup Guide

## Prerequisites

- Node.js 18 LTS or higher
- MongoDB Atlas account
- Docker & Docker Compose (optional, for containerized setup)
- Google Cloud Account (for cloud deployment)
- Git

## Step 1: Clone Repository

```bash
git clone https://github.com/yourusername/ecommerce-platform.git
cd ecommerce-platform
```

## Step 2: Environment Setup

### Backend Configuration

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
JWT_SECRET=your_secure_random_secret
JWT_EXPIRE=7d

# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxx

# Cloudinary
CLOUDINARY_NAME=xxxxx
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxx

# Email (Gmail SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Frontend
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration

```bash
cp frontend/.env.example frontend/.env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Step 3: Local Development Setup

### Option A: With Docker Compose (Recommended)

```bash
docker-compose up
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- MongoDB: localhost:27017

### Option B: Manual Setup

**Backend Setup:**
```bash
cd backend
npm install
npm run dev
```

**Frontend Setup (new terminal):**
```bash
cd frontend
npm install
npm start
```

## Step 4: Create Sample Data

Connect to MongoDB and create initial categories and sample products:

```javascript
// Sample products
db.products.insertMany([
  {
    name: "Aari Embroidery Kit",
    category: "aari_materials",
    price: 2999,
    stock: 50,
    description: "Complete aari embroidery kit with tools and materials"
  },
  {
    name: "Professional Baking Set",
    category: "baking_tools",
    price: 4999,
    stock: 30,
    description: "30-piece professional baking tools set"
  }
]);

// Sample classes
db.classes.insertMany([
  {
    title: "Aari Work Basics",
    category: "aari_work",
    price: 1499,
    maxStudents: 20,
    startDate: new Date(),
    description: "Learn basic aari embroidery techniques"
  },
  {
    title: "Advanced Baking",
    category: "baking",
    price: 2999,
    maxStudents: 15,
    startDate: new Date(),
    description: "Master advanced baking techniques"
  }
]);
```

## Step 5: Admin Setup

1. Register an account through `/register` page
2. Update user role to admin in MongoDB:

```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
);
```

3. Access admin dashboard at `/admin`

## Configuration Details

### MongoDB Atlas Setup

1. Go to mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Create database user
5. Get connection string
6. Add IP to whitelist (0.0.0.0/0 for development)

### Razorpay Setup

1. Go to razorpay.com
2. Create account
3. Go to Settings > API Keys
4. Copy Key ID and Secret
5. Use test keys for development

### Cloudinary Setup

1. Go to cloudinary.com
2. Sign up for free account
3. Go to Dashboard
4. Copy Cloud Name, API Key, API Secret

### Google Cloud Setup (for deployment)

```bash
# Create project
gcloud projects create ecommerce-platform

# Set default project
gcloud config set project ecommerce-platform

# Enable required APIs
gcloud services enable container.googleapis.com
gcloud services enable cloudbuild.googleapis.com

# Create GKE cluster
gcloud container clusters create ecommerce-cluster \
  --region us-central1 \
  --num-nodes 3 \
  --machine-type n1-standard-2

# Get credentials
gcloud container clusters get-credentials ecommerce-cluster --region us-central1
```

## Testing API Endpoints

Use Postman or curl:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "9876543210",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Get products
curl http://localhost:5000/api/products

# Get classes
curl http://localhost:5000/api/classes
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### MongoDB Connection Issues
```bash
# Test connection
mongosh "mongodb+srv://username:password@cluster.mongodb.net/test"
```

### Docker Issues
```bash
# Remove all containers and volumes
docker-compose down -v

# Rebuild containers
docker-compose build --no-cache
docker-compose up
```

## Next Steps

1. Customize branding and colors in frontend
2. Configure payment gateway for production
3. Set up email notifications
4. Deploy to Google Cloud
5. Set up domain and SSL certificate

## Additional Resources

- [Express.js Documentation](https://expressjs.com)
- [React Documentation](https://react.dev)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Google Cloud Documentation](https://cloud.google.com/docs)
- [Kubernetes Documentation](https://kubernetes.io/docs)
