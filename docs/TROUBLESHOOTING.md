# Troubleshooting Guide

## Common Issues and Solutions

### Installation Issues

#### Node.js or npm not found
```bash
# Install Node.js from https://nodejs.org/
# Verify installation
node --version
npm --version
```

#### npm install fails
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install

# If specific package fails, try global install
npm install -g <package-name>
```

#### Port already in use
```bash
# Find process using port 5000 (backend)
lsof -i :5000
kill -9 <PID>

# Find process using port 3000 (frontend)
lsof -i :3000
kill -9 <PID>

# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Docker Issues

#### Docker daemon not running
```bash
# Start Docker daemon
# macOS
open /Applications/Docker.app

# Linux
sudo systemctl start docker

# Windows
# Restart Docker Desktop
```

#### Docker build fails
```bash
# Clear Docker cache
docker system prune -a

# Rebuild images
docker-compose build --no-cache

# Check Docker logs
docker logs <container-id>
```

#### Container exits immediately
```bash
# Check container logs
docker logs <container-name>

# Run container with interactive terminal
docker run -it <image-name> /bin/bash

# Check container health
docker ps -a
```

### Database Issues

#### MongoDB connection error
```bash
# Check MongoDB connection string
echo $MONGODB_URI

# Test connection with mongosh
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/test"

# Verify MongoDB Atlas network access
# Go to MongoDB Atlas > Network Access > Add IP Address
```

#### Database connection timeout
```bash
# Check network connectivity
ping cluster.mongodb.net

# Verify credentials are correct
# Check .env file for MONGODB_URI

# Check MongoDB Atlas IP whitelist
# Allow connection from 0.0.0.0/0 (development only)
```

#### No data in database
```bash
# Connect to MongoDB
mongosh <connection-string>

# Check databases
show databases

# Check collections
use ecommerce
show collections

# View documents
db.users.find()
```

### Backend Issues

#### Backend won't start
```bash
# Check for syntax errors
node -c src/server.js

# Start with debug output
DEBUG=* npm run dev

# Check for missing dependencies
npm ls

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

#### API returns 404
```bash
# Verify route exists
# Check backend/src/routes/

# Verify route is imported in server.js
# Check backend/src/server.js

# Check API path
# Should be /api/route-name
```

#### Authentication errors
```bash
# Check JWT secret is set
echo $JWT_SECRET

# Verify token format
# Should be: Bearer <token>

# Check token expiration
# Default: 7 days

# Generate new token
# Login again to get new token
```

#### CORS errors
```bash
# Check CORS configuration in server.js
# Verify FRONTEND_URL matches client URL

# Add origin to CORS whitelist
// backend/src/server.js
cors({
  origin: ['http://localhost:3000', 'https://yourdomain.com'],
  credentials: true
})
```

#### Payment gateway errors
```bash
# Check Razorpay credentials
echo $RAZORPAY_KEY_ID
echo $RAZORPAY_KEY_SECRET

# Verify credentials are correct
# Check Razorpay Dashboard for key ID and secret

# Use test keys for development
# Switch to production keys only for live deployment
```

### Frontend Issues

#### React app won't start
```bash
# Check Node version
node --version

# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Start development server
npm start
```

#### Port 3000 already in use
```bash
# Use different port
PORT=3001 npm start

# Or kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

#### Build fails
```bash
# Check for TypeScript errors
npm run lint

# Clear build cache
rm -rf build

# Rebuild
npm run build

# Check for missing environment variables
cat .env
```

#### API calls return CORS error
```bash
# Check API proxy in package.json
"proxy": "http://localhost:5000"

# Or check REACT_APP_API_URL
echo $REACT_APP_API_URL

# Verify backend is running
curl http://localhost:5000/health
```

### Kubernetes Issues

#### Pod won't start
```bash
# Check pod logs
kubectl logs <pod-name> -n ecommerce

# Describe pod for events
kubectl describe pod <pod-name> -n ecommerce

# Check pod status
kubectl get pods -n ecommerce -o wide
```

#### Service not accessible
```bash
# Check service status
kubectl get svc -n ecommerce

# Check service endpoints
kubectl get endpoints -n ecommerce

# Port forward for debugging
kubectl port-forward svc/backend-service 5000:5000 -n ecommerce
```

#### Image pull errors
```bash
# Check image availability
gcloud container images list

# Verify image URL in deployment
kubectl describe deployment backend-deployment -n ecommerce

# Push image to registry
docker push gcr.io/PROJECT_ID/backend:latest
```

#### Persistent volume issues
```bash
# Check persistent volumes
kubectl get pv

# Check persistent volume claims
kubectl get pvc -n ecommerce

# Describe volume
kubectl describe pvc <pvc-name> -n ecommerce
```

### Performance Issues

#### Slow API responses
```bash
# Check database indexes
db.users.getIndexes()

# Create missing indexes
db.products.createIndex({ category: 1 })

# Monitor database performance
# Go to MongoDB Atlas > Performance

# Check for slow queries
# Enable query profiling
db.setProfilingLevel(1)
db.system.profile.find().pretty()
```

#### High memory usage
```bash
# Check memory limits
kubectl describe node

# Monitor memory usage
kubectl top pods -n ecommerce

# Increase memory limits
kubectl set resources deployment backend-deployment \
  --limits=memory=512Mi -n ecommerce
```

#### Slow frontend
```bash
# Check bundle size
npm run build
# Check build/static folder size

# Analyze bundle
npm install --save-dev webpack-bundle-analyzer

# Check for unused dependencies
npm ls

# Remove unused packages
npm uninstall <package-name>
```

### Deployment Issues

#### GitHub Actions workflow fails
```bash
# Check workflow status
# Go to GitHub > Actions > Latest run

# View workflow logs
# Click on failed job to see logs

# Debug locally
# Run same commands in local terminal

# Check secrets are set
# Go to GitHub > Settings > Secrets
```

#### Deployment stuck in rolling update
```bash
# Check deployment status
kubectl rollout status deployment/backend-deployment -n ecommerce

# View rollout history
kubectl rollout history deployment/backend-deployment -n ecommerce

# Rollback to previous version
kubectl rollout undo deployment/backend-deployment -n ecommerce
```

#### DNS not resolving
```bash
# Check DNS configuration
gcloud dns managed-zones list

# Verify DNS records
gcloud dns record-sets list --zone=<zone-name>

# Flush local DNS cache
# macOS
sudo dscacheutil -flushcache

# Linux
sudo systemctl restart systemd-resolved

# Windows
ipconfig /flushdns
```

## Debug Commands

### Backend Debug
```bash
# Enable debug output
DEBUG=* npm run dev

# Check running processes
ps aux | grep node

# Monitor system resources
top

# Check file descriptors
lsof -p <pid>
```

### Docker Debug
```bash
# View container logs
docker logs <container-id>

# Follow logs
docker logs -f <container-id>

# Execute command in running container
docker exec -it <container-id> /bin/bash

# Inspect container
docker inspect <container-id>

# Check networks
docker network ls
docker network inspect ecommerce-network
```

### Kubernetes Debug
```bash
# Get cluster info
kubectl cluster-info

# Describe node
kubectl describe node <node-name>

# Get all resources
kubectl get all -n ecommerce

# View events
kubectl get events -n ecommerce

# Debug pod
kubectl debug pod/<pod-name> -it -n ecommerce

# Port forward
kubectl port-forward pod/<pod-name> 5000:5000 -n ecommerce
```

### Database Debug
```bash
# Connect to MongoDB
mongosh <connection-string>

# Check database stats
db.stats()

# Find slow queries
db.system.profile.find().pretty()

# Check collection size
db.collection.stats()

# Analyze query performance
db.collection.find({...}).explain("executionStats")
```

## Getting Help

1. **Check Documentation**
   - [Express.js Docs](https://expressjs.com)
   - [React Docs](https://react.dev)
   - [MongoDB Docs](https://docs.mongodb.com)
   - [Kubernetes Docs](https://kubernetes.io/docs)

2. **Search for Issues**
   - GitHub Issues
   - Stack Overflow
   - Community Forums

3. **Check Logs**
   - Application logs
   - Docker logs
   - Kubernetes logs
   - Browser console

4. **Create Minimal Reproduction**
   - Isolate the issue
   - Create minimal test case
   - Share configuration

5. **Report Issues**
   - GitHub Issues
   - Include error message
   - Include steps to reproduce
   - Include environment information
