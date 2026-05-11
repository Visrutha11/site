# Quick Start: Using Your New Platform Features

## 🚀 Get Started in 3 Steps

### Step 1: Populate Database with Sample Data
```bash
cd backend
npm run seed
```

**What this does:**
- ✅ Adds 19 products across 7 categories
- ✅ Adds 5 classes with detailed syllabi
- ✅ Ready for immediate use

### Step 2: Start the Application
```bash
docker-compose up
```

Or manually:
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm start
```

### Step 3: Access the Platform
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Docs**: See API.md for endpoint details

---

## 📚 What You Got

### Classes (5 Total with Detailed Syllabi)
All classes come pre-loaded with week-by-week curriculum:

| Class | Duration | Skill Level | Price |
|-------|----------|------------|-------|
| Aari Work - Beginner | 4 weeks | Beginner | ₹1,599 |
| Aari Work - Advanced | 8 weeks | Advanced | ₹3,299 |
| Baking Basics | 4 weeks | Beginner | ₹1,199 |
| Cake Decorating - Pro | 9 weeks | Advanced | ₹2,499 |
| Mixology Basics | 4 weeks | Beginner | ₹999 |

**Each class includes:**
- Week-by-week topics
- Learning outcomes for each week
- Detailed subtopics with time allocation
- Real-world project examples

### Products (19 Total)

| Category | Items | Price Range |
|----------|-------|-------------|
| Aari Materials | 3 | ₹599 - ₹2,999 |
| Brooch Making | 2 | ₹499 - ₹1,499 |
| Paper Flowers | 2 | ₹749 - ₹1,899 |
| Mehendi Materials | 3 | ₹399 - ₹1,299 |
| Baking Tools | 3 | ₹699 - ₹4,999 |
| Masala Products | 3 | ₹299 - ₹699 |
| Home Care | 2 | ₹299 - ₹599 |

---

## 🛠️ Admin Features

### Access Admin Dashboard
1. Create an account via `/register`
2. Update user role to admin using the admin API:
   ```bash
   PUT /api/admin/users/{userId}/role
   {
     "role": "admin"
   }
   ```
3. Access admin API endpoints

### Admin Dashboard (GET /api/admin/dashboard)
Shows:
- Total products, classes, users, orders
- Total revenue and pending orders
- Top 5 best-selling products
- Sales by category

### Product Management
```bash
# List products
GET /api/admin/products

# Create product
POST /api/admin/products
{
  "name": "Product Name",
  "category": "baking_tools",
  "price": 1999,
  "stock": 50
}

# Update product
PUT /api/admin/products/{id}
{
  "price": 1799,
  "stock": 40
}

# Delete product
DELETE /api/admin/products/{id}
```

### Order Management
```bash
# View all orders
GET /api/admin/orders

# Get order details
GET /api/admin/orders/{id}

# Update order status
PUT /api/admin/orders/{id}/status
{
  "orderStatus": "shipped",
  "trackingNumber": "TRACK123"
}
```

### Analytics
```bash
# Revenue by day
GET /api/admin/analytics/revenue?groupBy=day

# Top customers
GET /api/admin/analytics/purchases
```

---

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| `ADMIN_AND_CLASSES_GUIDE.md` | Complete admin guide with examples |
| `ENHANCEMENT_SUMMARY.md` | What was added and how it works |
| `API.md` | Full API endpoint documentation |
| `README.md` | Project overview and setup |

---

## 🔑 Key Points

✅ **Database Seeded**: Run `npm run seed` once, data persists  
✅ **Admin Ready**: Full admin API for managing products, orders, users  
✅ **Detailed Curriculum**: Every class has week-by-week syllabus  
✅ **Production Data**: 19 realistic products with pricing  
✅ **Analytics Ready**: View revenue, sales, and customer data  

---

## 🎯 What's Next?

The backend is complete. To finish the platform:

1. **Implement Admin Frontend** (React components for)
   - Dashboard with charts
   - Product management CRUD
   - Order management interface
   - User role assignment
   - Analytics visualization

2. **Test the Payment Flow**
   - Use Razorpay test credentials
   - Complete a sample purchase
   - Verify order creation and tracking

3. **Deploy to Google Cloud**
   - Create GKE cluster
   - Configure CI/CD with GitHub Actions
   - Set up monitoring and backups

---

## 📞 Common Tasks

### Add a New Product
```bash
curl -X POST http://localhost:5000/api/admin/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Aari Kit",
    "category": "aari_materials",
    "price": 3999,
    "discountPrice": 3299,
    "stock": 25,
    "description": "Advanced aari kit with premium materials",
    "sku": "AARI-KIT-002"
  }'
```

### Update Order Status to Shipped
```bash
curl -X PUT http://localhost:5000/api/admin/orders/ORDER_ID/status \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "orderStatus": "shipped",
    "trackingNumber": "TRACK-123-456"
  }'
```

### View Revenue This Month
```bash
curl "http://localhost:5000/api/admin/analytics/revenue?groupBy=day&startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 💡 Tips

- **Test Data**: Use `npm run seed` to reset with sample data anytime
- **Admin Endpoints**: All require valid JWT token and admin role
- **Product Categories**: Use the enum values from schema (aari_materials, brooch_materials, etc.)
- **Order Tracking**: Use `trackingNumber` field to provide customers with shipping updates
- **Analytics**: Group revenue by day/week/month for different reporting needs

---

## 🎓 Class Details Summary

### Aari Work - Beginner (4 weeks, ₹1,599)
- Week 1: Introduction & tools
- Week 2: Basic stitches
- Week 3: Decorative stitches
- Week 4: First project

### Aari Work - Advanced (8 weeks, ₹3,299)
- Weeks 1-3: Advanced techniques & premium materials
- Weeks 4-6: Commercial projects & business planning
- Weeks 7-8: Bridal pieces & certification

### Baking Basics (4 weeks, ₹1,199)
- Week 1: Fundamentals
- Week 2: Breads & rolls
- Week 3: Cakes & cupcakes
- Week 4: Cookies & pastries

### Cake Decorating - Pro (9 weeks, ₹2,499)
- Week 1-3: Frosting & piping techniques
- Week 4-6: Wedding cakes & themed designs
- Week 7-9: Advanced projects & business

### Mixology Basics (4 weeks, ₹999)
- Week 1: Spirit education
- Week 2: Mixing techniques
- Week 3: Classic cocktails
- Week 4: Presentation & service

---

Ready to go! 🚀 Start with `npm run seed` and you're set.
