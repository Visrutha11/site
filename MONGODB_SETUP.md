# Setting Up MongoDB for Seeding

## Option 1: Using Docker Compose (Recommended)

The easiest way to get MongoDB running is with Docker Compose:

```bash
# From the root directory
docker-compose up -d mongodb
```

This will:
- Start MongoDB container on port 27017
- Create admin user: `admin` / password: `password123`
- Create database: `ecommerce`
- Wait for healthcheck before backend connects

Then run the seed:
```bash
cd backend && npm run seed
```

**Verify MongoDB is running:**
```bash
docker ps | grep ecommerce-mongo
```

---

## Option 2: Local MongoDB Installation

If you have MongoDB installed locally, ensure it's running:

**Windows:**
```bash
# If installed via MongoDB installer
mongod --dbpath "C:\data\db"

# Or if registered as service
net start MongoDB
```

**Mac:**
```bash
# If installed via Homebrew
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

Then update `.env`:
```
MONGODB_URI=mongodb://localhost:27017/ecommerce
```

And run the seed:
```bash
cd backend && npm run seed
```

---

## Option 3: MongoDB Atlas (Cloud)

1. Create account at [mongodb.com/cloud](https://mongodb.com/cloud)
2. Create a free cluster
3. Get your connection string
4. Update `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
```

5. Run the seed:
```bash
cd backend && npm run seed
```

---

## Troubleshooting

**Error: "connect ECONNREFUSED 127.0.0.1:27017"**
- MongoDB is not running
- Start it using one of the options above

**Error: "authentication failed"**
- Check username and password in MONGODB_URI
- For Docker: `admin` / `password123`
- For local: depends on your setup

**Error: "database does not exist"**
- Normal - MongoDB will create it automatically when you connect

---

## Quick Start (Docker Compose)

```bash
# 1. Start MongoDB
docker-compose up -d mongodb

# 2. Wait 5 seconds for healthcheck
sleep 5

# 3. Run seed
cd backend && npm run seed

# 4. You should see:
# 🌱 Starting database seeding...
# 📡 Connecting to MongoDB...
# ✅ Successfully connected to MongoDB
# 📦 Adding sample products...
# ✅ Added 19 products
# 📚 Adding sample classes...
# ✅ Added 5 classes
# ✨ Database seeding completed successfully!
```

---

## Verify Seed Data

After seeding, check the data in MongoDB:

**Using MongoDB Compass:**
- Connect to: `mongodb://admin:password123@localhost:27017`
- Database: `ecommerce`
- Collections: `products`, `classes`

**Using MongoDB CLI:**
```bash
mongosh --username admin --password password123 --authenticationDatabase admin

use ecommerce
db.products.countDocuments()   # Should show 19
db.classes.countDocuments()     # Should show 5
```

---

Once MongoDB is running and seeding completes, you can start the full application:

```bash
docker-compose up
```

This will start:
- MongoDB (database)
- Backend API (port 5000)
- Frontend (port 3000)
- Redis (cache, optional)
