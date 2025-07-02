# Production Dockerfile for Server
FROM --platform=linux/arm64 node:18-alpine AS builder

WORKDIR /app

# Install dependencies for native modules (ARM64 compatible)
RUN apk add --no-cache python3 make g++

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build the application
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Install runtime dependencies
RUN apk add --no-cache postgresql-client bash

# Copy built application and dependencies
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/public ./public
COPY --from=builder /app/healthcheck.js ./
COPY --from=builder /app/wait-for-db.sh ./

# Make wait script executable
RUN chmod +x wait-for-db.sh

# Generate Prisma client in production environment
RUN npx prisma generate

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node healthcheck.js

# Start the application
CMD ["./wait-for-db.sh", "postgres", "sh", "-c", "npx prisma db push && npm start"]
