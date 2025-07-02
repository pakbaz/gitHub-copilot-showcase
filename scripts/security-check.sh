#!/bin/bash

# Security Validation Script for Cooking Blog
# This script validates that the repository follows security best practices

echo "🔒 Security Validation for Cooking Blog"
echo "======================================="

# Initialize counters
ERRORS=0
WARNINGS=0

# Function to log error
log_error() {
    echo "❌ ERROR: $1"
    ((ERRORS++))
}

# Function to log warning
log_warning() {
    echo "⚠️  WARNING: $1"
    ((WARNINGS++))
}

# Function to log success
log_success() {
    echo "✅ $1"
}

echo ""
echo "📋 Checking for hardcoded secrets..."

# Check for hardcoded passwords
if grep -r "password.*=" --include="*.js" --include="*.ts" --include="*.yml" --include="*.yaml" --exclude="*.example" --exclude="SECURITY*" --exclude="PRODUCTION*" . 2>/dev/null | grep -v "node_modules" | grep -v "\.git" | grep -v "\${" | grep -v "your_" | grep -v "Makefile" | grep -q .; then
    log_error "Found potential hardcoded passwords in source code"
    echo "   Run: grep -r 'password.*=' --include='*.js' --include='*.ts' --include='*.yml' . | grep -v node_modules"
else
    log_success "No hardcoded passwords found"
fi

# Check for hardcoded API keys
if grep -r -i "api.*key.*=" --include="*.js" --include="*.ts" --include="*.yml" --exclude="*.example" . 2>/dev/null | grep -v "node_modules" | grep -v "\.git" | grep -v "\${" | grep -q .; then
    log_warning "Found potential hardcoded API keys"
else
    log_success "No hardcoded API keys found"
fi

echo ""
echo "📁 Checking environment file configuration..."

# Check .env is not committed
if [ -f .env ]; then
    log_error ".env file exists in repository - should be in .gitignore only"
else
    log_success ".env file not committed to repository"
fi

# Check .env.example exists
if [ -f .env.example ]; then
    log_success ".env.example template exists"
else
    log_error ".env.example template missing"
fi

# Check .env.production.example exists
if [ -f .env.production.example ]; then
    log_success ".env.production.example template exists"
else
    log_error ".env.production.example template missing"
fi

# Check .gitignore includes .env
if grep -q "^\.env$" .gitignore 2>/dev/null; then
    log_success ".env files are properly ignored in .gitignore"
else
    log_error ".env not found in .gitignore"
fi

echo ""
echo "📦 Checking Docker configuration..."

# Check Docker Compose files use environment variables
if grep -q "\${" docker-compose.yml && grep -q "\${" docker-compose.prod.yml; then
    log_success "Docker Compose files use environment variables"
else
    log_error "Docker Compose files may have hardcoded values"
fi

# Check for non-root user in Dockerfiles
if [ -f server/Dockerfile ] && grep -q "USER" server/Dockerfile; then
    log_success "Server Dockerfile uses non-root user"
else
    log_warning "Server Dockerfile should specify non-root user"
fi

if [ -f client/Dockerfile ] && grep -q "USER" client/Dockerfile; then
    log_success "Client Dockerfile uses non-root user"
else
    log_warning "Client Dockerfile should specify non-root user"
fi

echo ""
echo "📋 Checking documentation..."

# Check security documentation exists
if [ -f SECURITY.md ]; then
    log_success "SECURITY.md documentation exists"
else
    log_error "SECURITY.md documentation missing"
fi

if [ -f SECURITY_CHECKLIST.md ]; then
    log_success "SECURITY_CHECKLIST.md exists"
else
    log_warning "SECURITY_CHECKLIST.md recommended"
fi

# Check deployment documentation exists
if [ -f DEPLOYMENT.md ]; then
    log_success "DEPLOYMENT.md documentation exists"
else
    log_warning "DEPLOYMENT.md documentation recommended"
fi

echo ""
echo "🔍 Checking dependencies..."

# Check for package-lock.json (helps prevent supply chain attacks)
if [ -f server/package-lock.json ] && [ -f client/package-lock.json ]; then
    log_success "Package lock files exist (prevents supply chain attacks)"
else
    log_warning "Package lock files missing - run npm install to generate"
fi

echo ""
echo "🚨 Checking for common security issues..."

# Check for console.log in production code (information disclosure)
if find . -name "*.js" -o -name "*.ts" | grep -v node_modules | grep -v "\.git" | xargs grep -l "console\.log" | grep -q .; then
    log_warning "Found console.log statements - consider removing for production"
fi

# Check for TODO/FIXME comments that might indicate security issues
if find . -name "*.js" -o -name "*.ts" -o -name "*.md" | grep -v node_modules | xargs grep -i "TODO.*secur\|FIXME.*secur" | grep -q .; then
    log_warning "Found security-related TODO/FIXME comments"
fi

echo ""
echo "======================================="
echo "📊 Security Validation Summary"
echo "======================================="

if [ $ERRORS -eq 0 ] && [ $WARNINGS -eq 0 ]; then
    echo "🎉 Perfect! No security issues found."
    exit 0
elif [ $ERRORS -eq 0 ]; then
    echo "✅ Good! No critical errors found."
    echo "⚠️  $WARNINGS warning(s) to address for optimal security."
    exit 0
else
    echo "❌ Found $ERRORS critical security error(s) that must be fixed!"
    echo "⚠️  Found $WARNINGS warning(s) to address."
    echo ""
    echo "Please fix all errors before deploying to production."
    exit 1
fi
