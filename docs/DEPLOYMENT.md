# Deployment Guide

## Deployment Checklist

- [ ] Environment variables configured
- [ ] MongoDB Atlas cluster created
- [ ] Razorpay account set up
- [ ] Cloudinary account set up
- [ ] Google Cloud project created
- [ ] GKE cluster created
- [ ] GitHub secrets configured
- [ ] Domain and SSL certificate ready
- [ ] Backup strategy planned

## Google Cloud Deployment

### 1. Set Up Google Cloud Project

```bash
# Create project
gcloud projects create ecommerce-prod --name="E-Commerce Platform"

# Set as active project
gcloud config set project ecommerce-prod

# Enable required services
gcloud services enable:
  - container.googleapis.com
  - compute.googleapis.com
  - cloudbuild.googleapis.com
  - artifactregistry.googleapis.com
  - cloudkms.googleapis.com
```

### 2. Create Service Account

```bash
# Create service account
gcloud iam service-accounts create ecommerce-ci \
  --display-name="E-Commerce CI/CD Service Account"

# Grant necessary roles
gcloud projects add-iam-policy-binding ecommerce-prod \
  --member=serviceAccount:ecommerce-ci@ecommerce-prod.iam.gserviceaccount.com \
  --role=roles/container.developer

# Create and download key
gcloud iam service-accounts keys create key.json \
  --iam-account=ecommerce-ci@ecommerce-prod.iam.gserviceaccount.com

# Save key.json to GitHub Secrets as GCP_SA_KEY
```

### 3. Create GKE Cluster

```bash
# Create cluster
gcloud container clusters create ecommerce-prod \
  --zone us-central1-a \
  --num-nodes 3 \
  --machine-type n1-standard-2 \
  --enable-stackdriver-kubernetes \
  --enable-ip-alias \
  --enable-autoscaling \
  --min-nodes 3 \
  --max-nodes 10

# Get credentials
gcloud container clusters get-credentials ecommerce-prod \
  --zone us-central1-a

# Verify connection
kubectl cluster-info
```

### 4. Set Up Docker Registry

```bash
# Enable Artifact Registry
gcloud services enable artifactregistry.googleapis.com

# Create repository
gcloud artifacts repositories create ecommerce \
  --repository-format=docker \
  --location=us-central1

# Configure Docker
gcloud auth configure-docker us-central1-docker.pkg.dev
```

### 5. Deploy to GKE

```bash
# Create namespace
kubectl create namespace ecommerce

# Create secrets
kubectl create secret generic backend-secrets \
  --from-env-file=backend/.env \
  --namespace=ecommerce

# Apply deployments
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/network-policy.yaml

# Verify deployment
kubectl get pods -n ecommerce
kubectl get svc -n ecommerce
```

### 6. Configure CI/CD with GitHub Actions

Add secrets to GitHub repository:

```
GCP_PROJECT_ID: ecommerce-prod
GCP_SA_KEY: <contents of key.json>
GKE_CLUSTER_NAME: ecommerce-prod
RAZORPAY_KEY_ID: <your key>
RAZORPAY_KEY_SECRET: <your secret>
CLOUDINARY_NAME: <your cloudinary name>
CLOUDINARY_API_KEY: <your api key>
CLOUDINARY_API_SECRET: <your secret>
```

### 7. Set Up Monitoring

```bash
# Create monitoring alert policies
gcloud monitoring policies create \
  --notification-channels=CHANNEL_ID \
  --display-name="High CPU Usage"
```

### 8. Configure Load Balancing

```bash
# Create static IP
gcloud compute addresses create ecommerce-ip --global

# Get IP address
gcloud compute addresses describe ecommerce-ip --global

# Create Ingress
kubectl apply -f - <<EOF
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: ecommerce-ingress
  namespace: ecommerce
spec:
  ingressClassName: gce
  rules:
  - host: yourdomain.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: frontend-service
            port:
              number: 80
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: backend-service
            port:
              number: 5000
EOF
```

## Database Backup & Recovery

### MongoDB Atlas Automated Backups

1. Log in to MongoDB Atlas
2. Go to Backup and Restore
3. Enable automatic backups
4. Set retention policy

### Manual Backup

```bash
# Backup database
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/ecommerce" \
  --out=./backup

# Restore database
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net/ecommerce" \
  ./backup
```

## SSL/TLS Certificate

### Using Google Managed Certificate

```bash
# Create managed certificate
gcloud compute ssl-certificates create ecommerce-cert \
  --domains=yourdomain.com,www.yourdomain.com

# Update Ingress with certificate
kubectl annotate ingress ecommerce-ingress \
  ingress.gcp.kubernetes.io/pre-shared-cert=ecommerce-cert \
  -n ecommerce
```

## Scaling Configuration

### Horizontal Pod Autoscaling

Already configured in `k8s/deployment.yaml` with:
- Min replicas: 3
- Max replicas: 10
- CPU threshold: 70%
- Memory threshold: 80%

### Vertical Pod Autoscaling

```bash
# Install VPA
gcloud container clusters update ecommerce-prod \
  --enable-vertical-pod-autoscaling \
  --zone us-central1-a
```

## Health Checks & Monitoring

### Liveness Probes
- Backend: `/health` endpoint
- Frontend: `/health` endpoint

### Readiness Probes
- Backend: `/health` endpoint
- Frontend: Home page

All configured in deployment.yaml

## Cost Optimization

1. **Use committed use discounts** on compute resources
2. **Enable auto-scaling** to match demand
3. **Use preemptible VMs** for non-critical workloads
4. **Monitor and optimize** database queries
5. **Use CDN** for static assets
6. **Implement caching** strategies

## Production Checklist

- [ ] All environment variables set correctly
- [ ] Database backups automated
- [ ] SSL certificate installed
- [ ] Monitoring and alerting configured
- [ ] Load balancing configured
- [ ] Auto-scaling enabled
- [ ] Security policies applied
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] API keys rotated
- [ ] Secrets not committed to git
- [ ] Application logging enabled
- [ ] Error tracking (Sentry) integrated
- [ ] Analytics configured
- [ ] Disaster recovery plan documented

## Disaster Recovery

### Backup Strategy
- Automated daily database backups
- 7-day retention policy
- Multi-region backup copies

### Recovery Procedure
1. Restore from latest backup
2. Verify data integrity
3. Deploy latest application version
4. Run smoke tests
5. Monitor system health

## Support & Maintenance

- Monitor Kubernetes dashboard
- Check application logs regularly
- Review security alerts
- Update dependencies monthly
- Test disaster recovery quarterly

For detailed troubleshooting, see TROUBLESHOOTING.md
