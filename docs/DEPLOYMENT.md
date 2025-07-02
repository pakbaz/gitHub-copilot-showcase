# Production Deployment Guide

## 🚀 Deployment Options

This guide covers secure deployment of the Culinary Chronicles food blog to production environments.

## 📋 Pre-Deployment Checklist

- [ ] Review [SECURITY.md](./SECURITY.md) for security best practices
- [ ] Set up production environment variables
- [ ] Configure HTTPS certificates
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy
- [ ] Test deployment in staging environment

## 🔐 Environment Configuration

### Required Environment Variables

```bash
# Database (REQUIRED)
POSTGRES_DB=cooking_blog_prod
POSTGRES_USER=your_secure_db_user
POSTGRES_PASSWORD=your_very_secure_password

# API Configuration (REQUIRED)
VITE_API_URL=https://api.your-domain.com

# Optional Security
POSTGRES_SSL=require
NODE_ENV=production
```

### Generating Secure Passwords

```bash
# Generate a secure database password
openssl rand -base64 32

# Or using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 🏗️ Deployment Methods

### 1. Docker Compose (Simple)

Best for: Small to medium applications, single server deployments

```bash
# 1. Set up environment
cp .env.production.example .env.production
# Edit .env.production with your values

# 2. Deploy
docker-compose -f docker-compose.prod.yml --env-file .env.production up -d

# 3. Verify deployment
curl -f https://your-domain.com/api/health
```

### 2. Cloud Native (Recommended)

#### AWS Deployment

**Components:**
- **Database**: Amazon RDS (PostgreSQL)
- **Backend**: AWS ECS with Fargate
- **Frontend**: AWS S3 + CloudFront
- **Secrets**: AWS Secrets Manager

**Example ECS Task Definition:**
```json
{
  "family": "cooking-blog-server",
  "taskRoleArn": "arn:aws:iam::account:role/ecsTaskRole",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "256",
  "memory": "512",
  "containerDefinitions": [
    {
      "name": "server",
      "image": "your-registry/cooking-blog-server:latest",
      "portMappings": [
        {
          "containerPort": 3001,
          "protocol": "tcp"
        }
      ],
      "secrets": [
        {
          "name": "POSTGRES_PASSWORD",
          "valueFrom": "arn:aws:secretsmanager:region:account:secret:cooking-blog/db-password"
        }
      ],
      "environment": [
        {
          "name": "POSTGRES_DB",
          "value": "cooking_blog_prod"
        },
        {
          "name": "NODE_ENV",
          "value": "production"
        }
      ]
    }
  ]
}
```

#### Google Cloud Deployment

**Components:**
- **Database**: Cloud SQL (PostgreSQL)
- **Backend**: Cloud Run
- **Frontend**: Cloud Storage + Cloud CDN
- **Secrets**: Secret Manager

**Example Cloud Run Deployment:**
```yaml
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: cooking-blog-server
  annotations:
    run.googleapis.com/cloudsql-instances: PROJECT_ID:REGION:INSTANCE_NAME
spec:
  template:
    metadata:
      annotations:
        run.googleapis.com/cloudsql-instances: PROJECT_ID:REGION:INSTANCE_NAME
    spec:
      containers:
      - image: gcr.io/PROJECT_ID/cooking-blog-server
        env:
        - name: POSTGRES_PASSWORD
          valueFrom:
            secretKeyRef:
              name: db-password
              key: password
        - name: POSTGRES_DB
          value: "cooking_blog_prod"
```

#### Azure Deployment

**Components:**
- **Database**: Azure Database for PostgreSQL
- **Backend**: Azure Container Instances or App Service
- **Frontend**: Azure Static Web Apps
- **Secrets**: Azure Key Vault

### 3. Kubernetes (Enterprise)

**Example Kubernetes manifests:**

```yaml
# ConfigMap
apiVersion: v1
kind: ConfigMap
metadata:
  name: cooking-blog-config
data:
  POSTGRES_DB: "cooking_blog_prod"
  NODE_ENV: "production"

---
# Secret
apiVersion: v1
kind: Secret
metadata:
  name: cooking-blog-secrets
type: Opaque
stringData:
  postgres-password: "your-secure-password"
  postgres-user: "your-db-user"

---
# Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cooking-blog-server
spec:
  replicas: 3
  selector:
    matchLabels:
      app: cooking-blog-server
  template:
    metadata:
      labels:
        app: cooking-blog-server
    spec:
      containers:
      - name: server
        image: your-registry/cooking-blog-server:latest
        ports:
        - containerPort: 3001
        envFrom:
        - configMapRef:
            name: cooking-blog-config
        env:
        - name: POSTGRES_PASSWORD
          valueFrom:
            secretKeyRef:
              name: cooking-blog-secrets
              key: postgres-password
        - name: POSTGRES_USER
          valueFrom:
            secretKeyRef:
              name: cooking-blog-secrets
              key: postgres-user
```

## 🔧 Production Configuration

### Database

**Recommended PostgreSQL Configuration:**
```sql
-- Create dedicated user with minimal permissions
CREATE USER cooking_blog_app WITH PASSWORD 'secure_password';
CREATE DATABASE cooking_blog_prod OWNER cooking_blog_app;

-- Grant minimal required permissions
GRANT CONNECT ON DATABASE cooking_blog_prod TO cooking_blog_app;
GRANT USAGE ON SCHEMA public TO cooking_blog_app;
GRANT CREATE ON SCHEMA public TO cooking_blog_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO cooking_blog_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO cooking_blog_app;

-- Set default permissions for future tables
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO cooking_blog_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO cooking_blog_app;
```

### Reverse Proxy (Nginx)

```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains";

    # Frontend
    location / {
        proxy_pass http://frontend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # API
    location /api/ {
        proxy_pass http://backend:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 📊 Monitoring

### Health Checks

The application provides health endpoints:
- `GET /api/health` - Basic health check
- `GET /api/health/db` - Database connectivity check

### Logging

Configure structured logging in production:

```javascript
// server/src/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'app.log' })
  ]
});
```

### Metrics

Consider implementing:
- Application metrics (response times, error rates)
- Database metrics (connection pool, query performance)
- Infrastructure metrics (CPU, memory, disk usage)

## 🔄 CI/CD Pipeline

### GitHub Actions (Included)

The project includes a CI/CD pipeline (`.github/workflows/ci.yml`) that:
- Runs tests
- Performs security scans
- Builds Docker images
- Tests deployment

### Example Production Deploy Step

```yaml
- name: Deploy to Production
  if: github.ref == 'refs/heads/main'
  run: |
    # Deploy to your production environment
    # Example: AWS ECS, Google Cloud Run, etc.
    echo "Deploying to production..."
```

## 🛡️ Security Hardening

### Container Security

```dockerfile
# Use specific version tags
FROM node:18.17.0-alpine

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Set proper permissions
COPY --chown=nextjs:nodejs . .
USER nextjs
```

### Network Security

- Use private subnets for databases
- Implement network segmentation
- Configure security groups/firewall rules
- Enable VPC flow logs

## 📋 Post-Deployment

### Verification

```bash
# Health checks
curl -f https://your-domain.com/api/health

# Test API endpoints
curl -f https://your-domain.com/api/posts

# Check SSL certificate
openssl s_client -connect your-domain.com:443 -servername your-domain.com
```

### Backup Strategy

```bash
# Database backup
pg_dump "postgresql://user:pass@host:5432/cooking_blog_prod" > backup_$(date +%Y%m%d).sql

# Automated backups (cron)
0 2 * * * /usr/local/bin/backup-db.sh
```

## 🆘 Troubleshooting

### Common Issues

**Database Connection Issues:**
```bash
# Check database connectivity
docker exec -it postgres-container psql -U user -d database -c "SELECT 1;"

# Check environment variables
docker exec -it app-container env | grep POSTGRES
```

**SSL/TLS Issues:**
```bash
# Test SSL configuration
curl -vI https://your-domain.com

# Check certificate expiration
openssl x509 -in certificate.crt -text -noout | grep "Not After"
```

## 📞 Support

For deployment issues:
1. Check the troubleshooting section above
2. Review logs: `docker-compose logs -f`
3. Verify environment variables
4. Check network connectivity
5. Consult cloud provider documentation
