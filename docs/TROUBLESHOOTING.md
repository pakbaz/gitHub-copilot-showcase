# Docker Troubleshooting Guide

This guide helps resolve common issues when running the Cooking Blog with Docker.

## Common Issues

### 1. Port Already in Use

**Error:** `Port 3000/3001/5432 is already in use`

**Solutions:**
```bash
# Check what's using the ports
netstat -ano | findstr :3000
netstat -ano | findstr :3001
netstat -ano | findstr :5432

# Stop conflicting services
# For Windows Task Manager or:
taskkill /PID <PID_NUMBER> /F

# Or change ports in docker-compose.yml
ports:
  - "3002:3000"  # Change external port
```

### 2. Database Connection Issues

**Error:** `Connection refused` or `Database not ready`

**Solutions:**
```bash
# Check if PostgreSQL container is running
docker-compose ps

# View database logs
docker-compose logs postgres

# Restart database container
docker-compose restart postgres

# Clean and restart
npm run docker:clean
npm run docker:dev
```

### 3. Volume Mount Issues (Windows)

**Error:** `Invalid volume specification`

**Solutions:**
```bash
# Ensure Docker Desktop has access to your drive
# Settings > Resources > File Sharing

# Use absolute paths
volumes:
  - C:\Users\username\project:/app

# Or use named volumes instead
volumes:
  - app_data:/app
```

### 4. Container Build Failures

**Error:** `Failed to build` or `Cannot find package`

**Solutions:**
```bash
# Clear Docker cache
docker builder prune -a

# Force rebuild without cache
docker-compose build --no-cache

# Clean and rebuild
npm run docker:clean
docker system prune -a
npm run docker:dev
```

### 5. Permission Issues (Linux/Mac)

**Error:** `Permission denied` or `EACCES`

**Solutions:**
```bash
# Fix file ownership
sudo chown -R $USER:$USER .

# Fix permissions
chmod +x start.sh
chmod +x server/wait-for-db.sh

# Run with correct user
docker-compose run --user $(id -u):$(id -g) server npm install
```

### 6. Hot Reload Not Working

**Issue:** Code changes not reflected in development

**Solutions:**
```bash
# Ensure volumes are mounted correctly
# Check docker-compose.dev.yml volumes section

# For Windows, use polling
# Add to vite.config.ts:
server: {
  watch: {
    usePolling: true
  }
}

# Restart development environment
npm run docker:dev:down
npm run docker:dev
```

### 7. Database Seeding Issues

**Error:** `Seed command failed` or `Table doesn't exist`

**Solutions:**
```bash
# Reset and reinitialize database
npm run docker:clean

# Start only database first
docker-compose up postgres -d

# Wait and then push schema
sleep 15
docker-compose exec server npx prisma db push

# Run seed manually
docker-compose exec server npm run db:seed
```

### 8. Memory Issues

**Error:** `Container killed` or `Out of memory`

**Solutions:**
```bash
# Increase Docker memory limit
# Docker Desktop > Settings > Resources > Memory

# Use lighter base images (already using alpine)
# Optimize container resource usage
# Reduce concurrent builds

# Monitor usage
docker stats
```

### 9. Network Issues

**Error:** `Network not found` or `Cannot connect to service`

**Solutions:**
```bash
# Recreate networks
docker network prune
docker-compose down
docker-compose up

# Check network connectivity
docker-compose exec client ping server
docker-compose exec server ping postgres

# Use service names for internal communication
# http://server:3001 not http://localhost:3001
```

### 10. Environment Variables Not Loading

**Issue:** Variables not available in containers

**Solutions:**
```bash
# Check .env files exist
ls -la server/.env
ls -la client/.env

# Copy from examples
cp server/.env.example server/.env
cp client/.env.example client/.env

# Verify variables in container
docker-compose exec server env | grep DATABASE_URL
docker-compose exec client env | grep VITE_API_URL
```

## Diagnostic Commands

### Check Container Status
```bash
# List all containers
docker ps -a

# Check specific service status
docker-compose ps

# View resource usage
docker stats
```

### View Logs
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs server
docker-compose logs client
docker-compose logs postgres

# Follow logs in real-time
docker-compose logs -f

# Last 100 lines
docker-compose logs --tail=100
```

### Container Inspection
```bash
# Enter container shell
docker-compose exec server sh
docker-compose exec client sh
docker-compose exec postgres psql -U admin -d cooking_blog

# Inspect container
docker inspect cooking-blog-server

# Check container processes
docker-compose exec server ps aux
```

### Network Debugging
```bash
# List networks
docker network ls

# Inspect network
docker network inspect cooking-blog_cooking-blog-network

# Test connectivity
docker-compose exec server nc -zv postgres 5432
docker-compose exec client nc -zv server 3001
```

## Performance Optimization

### Build Optimization
```bash
# Use .dockerignore files
# Multi-stage builds for production
# Cache npm dependencies

# Example .dockerignore:
node_modules
*.log
.git
dist
```

### Development Optimization
```bash
# Use named volumes for node_modules
volumes:
  - ./server:/app
  - node_modules_server:/app/node_modules

# Enable BuildKit for faster builds
export DOCKER_BUILDKIT=1
```

## Recovery Procedures

### Complete Reset
```bash
# Stop everything
npm run docker:clean

# Remove all images
docker rmi $(docker images -q)

# Clean system
docker system prune -a --volumes

# Restart from scratch
npm run docker:dev
```

### Partial Reset
```bash
# Reset only containers
docker-compose down
docker-compose up --build

# Reset only database
docker-compose stop postgres
docker volume rm cooking-blog_postgres_data
docker-compose up postgres -d
```

### Backup and Restore
```bash
# Backup database
docker-compose exec postgres pg_dump -U admin cooking_blog > backup.sql

# Restore database
docker-compose exec -T postgres psql -U admin cooking_blog < backup.sql

# Backup volumes
docker run --rm -v cooking-blog_postgres_data:/data -v $(pwd):/backup alpine tar czf /backup/db_backup.tar.gz -C /data .

# Restore volumes
docker run --rm -v cooking-blog_postgres_data:/data -v $(pwd):/backup alpine tar xzf /backup/db_backup.tar.gz -C /data
```

## Getting Help

1. **Check logs first:** `npm run docker:logs`
2. **Verify prerequisites:** Docker, Docker Compose installed
3. **Try clean restart:** `npm run docker:clean && npm run docker:dev`
4. **Check Docker resources:** Ensure enough memory/disk space
5. **Validate configuration:** Check docker-compose.yml and .env files

## Useful Docker Commands

```bash
# View Docker version
docker --version
docker-compose --version

# Check Docker daemon
docker system info

# Monitor resources
docker system df
docker system events

# Cleanup commands
docker container prune
docker image prune
docker volume prune
docker network prune
docker system prune -a
```
