# Security & Deployment Guide

## 🔒 Security Best Practices

This project follows security best practices for production deployment. **No sensitive information is stored in the repository.**

## 🌍 Environment Configuration

### Development Setup

1. **Copy environment template:**
   ```bash
   cp .env.example .env
   ```

2. **Update with your local values:**
   ```bash
   # .env file (not committed to git)
   POSTGRES_DB=cooking_blog
   POSTGRES_USER=your_local_user
   POSTGRES_PASSWORD=your_local_password
   VITE_API_URL=http://localhost:3001
   ```

3. **Start development environment:**
   ```bash
   docker-compose up -d
   ```

### Production Deployment

#### Environment Variables

Set these environment variables in your production environment:

```bash
# Required Database Configuration
POSTGRES_DB=cooking_blog_prod
POSTGRES_USER=your_production_db_user
POSTGRES_PASSWORD=your_secure_production_password

# Required API Configuration
VITE_API_URL=https://your-production-domain.com

# Optional Security Configuration
POSTGRES_SSL=require
NODE_TLS_REJECT_UNAUTHORIZED=1
```

#### Recommended Production Values

- **Database Password**: Use a strong, randomly generated password (32+ characters)
- **Database User**: Create a dedicated database user with minimal required permissions
- **SSL**: Enable SSL for database connections in production
- **API URL**: Use HTTPS endpoints only

#### Deployment Methods

##### 1. Docker Compose (Simple)
```bash
# Set environment variables
export POSTGRES_DB=cooking_blog_prod
export POSTGRES_USER=your_db_user
export POSTGRES_PASSWORD=your_secure_password
export VITE_API_URL=https://your-domain.com

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

##### 2. Cloud Deployment (Recommended)

For production, consider using:
- **Database**: Managed PostgreSQL (AWS RDS, Google Cloud SQL, Azure Database)
- **Backend**: Container service (AWS ECS, Google Cloud Run, Azure Container Instances)
- **Frontend**: Static hosting (Vercel, Netlify, AWS S3 + CloudFront)

#### Environment Variable Sources

**Local Development:**
- `.env` file (gitignored)

**Production Options:**
- Docker secrets
- Kubernetes secrets
- Cloud provider secret managers (AWS Secrets Manager, Google Secret Manager)
- CI/CD pipeline variables
- Environment variables in hosting platform

## 🛡️ Security Features

### Implemented
- ✅ **No hardcoded secrets** in source code
- ✅ **Environment variable configuration** for all sensitive data
- ✅ **Proper .gitignore** to prevent accidental secret commits
- ✅ **Separation of dev/prod** configurations
- ✅ **Docker security** with non-root users where applicable
- ✅ **Database user isolation** with specific permissions

### Recommended for Production
- 🔧 **HTTPS enforcement** (configure reverse proxy/load balancer)
- 🔧 **Database SSL** connection (set `POSTGRES_SSL=require`)
- 🔧 **Rate limiting** (implement in reverse proxy)
- 🔧 **CORS configuration** (update for specific domains)
- 🔧 **Security headers** (CSP, HSTS, etc.)
- 🔧 **Container scanning** for vulnerabilities
- 🔧 **Regular dependency updates**

## 🚀 Quick Production Checklist

Before deploying to production:

- [ ] Set strong database password
- [ ] Configure proper VITE_API_URL for your domain
- [ ] Enable database SSL
- [ ] Set up HTTPS for frontend and API
- [ ] Configure proper CORS settings
- [ ] Set up monitoring and logging
- [ ] Configure automated backups
- [ ] Test with production-like data volume
- [ ] Set up CI/CD pipeline
- [ ] Configure security headers

## 🔐 Secret Management Examples

### Using Docker Secrets
```yaml
# docker-compose.prod.yml
secrets:
  postgres_password:
    file: ./secrets/postgres_password.txt

services:
  postgres:
    secrets:
      - postgres_password
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/postgres_password
```

### Using AWS Secrets Manager
```bash
# Retrieve secret from AWS
POSTGRES_PASSWORD=$(aws secretsmanager get-secret-value \
  --secret-id prod/cooking-blog/db-password \
  --query SecretString --output text)

# Use in deployment
docker-compose -f docker-compose.prod.yml up -d
```

### Using Kubernetes Secrets
```yaml
apiVersion: v1
kind: Secret
metadata:
  name: cooking-blog-secrets
type: Opaque
stringData:
  postgres-password: "your-secure-password"
  postgres-user: "your-db-user"
```

## 📧 Security Contact

If you discover a security vulnerability, please email [security@your-domain.com] instead of using the issue tracker.

## 🔄 Security Updates

- Regularly update dependencies: `npm audit fix`
- Update base Docker images
- Monitor security advisories for PostgreSQL, Node.js, and React
- Review and rotate secrets periodically
