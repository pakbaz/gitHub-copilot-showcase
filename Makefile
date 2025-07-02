# Culinary Chronicles - Food Blog Makefile
# Common development tasks for the food blog application

.PHONY: help start stop restart clean logs build dev fresh-start seed status setup security-check generate-password audit prod-setup

# Default target - show help
help:
	@echo "🍳 Culinary Chronicles - Food Blog"
	@echo ""
	@echo "Available commands:"
	@echo "  setup          - Initial setup (copy .env.example to .env)"
	@echo "  start          - Start all services with Docker Compose"
	@echo "  stop           - Stop all services"
	@echo "  restart        - Restart all services"
	@echo "  clean          - Stop services and remove all data (fresh start)"
	@echo "  fresh-start    - Complete reset and restart with automatic seeding"
	@echo "  logs           - View logs from all services"
	@echo "  build          - Rebuild all containers"
	@echo "  dev            - Start in development mode with auto-reload"
	@echo "  seed           - Manually run database seeding"
	@echo "  status         - Show status of all services"
	@echo "  security-check - Run security audit and vulnerability scan"
	@echo "  generate-password - Generate a secure password for production"
	@echo "  audit          - Run npm audit on all packages"
	@echo "  prod-setup     - Setup production environment (copy .env.production.example)"
	@echo ""
	@echo "Quick Start:"
	@echo "  make setup     # Copy environment template"
	@echo "  make start     # Start everything (auto-seeds on first run)"
	@echo "  make fresh-start  # Reset everything and start clean"

# Initial setup - copy environment template
setup:
	@echo "🔧 Setting up environment..."
	@if [ ! -f .env ]; then \
		cp .env.example .env; \
		echo "✅ Created .env file from template"; \
		echo "📝 Edit .env file with your configuration if needed"; \
	else \
		echo "⚠️  .env file already exists"; \
	fi

# Start all services
start:
	@echo "🚀 Starting Culinary Chronicles..."
	@if [ ! -f .env ]; then \
		echo "⚠️  No .env file found. Running setup first..."; \
		$(MAKE) setup; \
	fi
	docker-compose up -d
	@echo "✅ Services started!"
	@echo "   Frontend: http://localhost:3000"
	@echo "   Backend:  http://localhost:3001"

# Stop all services
stop:
	@echo "🛑 Stopping services..."
	docker-compose down
	@echo "✅ Services stopped!"

# Restart all services
restart: stop start

# Clean everything (remove volumes and data)
clean:
	@echo "🧹 Cleaning up everything..."
	docker-compose down -v --remove-orphans
	docker system prune -f
	@echo "✅ Cleanup complete!"

# Fresh start - reset everything and restart
fresh-start: clean
	@echo "🌱 Starting fresh with automatic database seeding..."
	docker-compose up -d
	@echo "✅ Fresh start complete!"
	@echo "   Frontend: http://localhost:3000"
	@echo "   Backend:  http://localhost:3001"
	@echo "   Database: Automatically seeded with sample recipes"

# View logs
logs:
	@echo "📋 Viewing service logs (Ctrl+C to exit)..."
	docker-compose logs -f

# Build/rebuild containers
build:
	@echo "🔨 Building containers..."
	docker-compose build --no-cache
	docker-compose up -d
	@echo "✅ Build complete!"

# Development mode
dev: start
	@echo "🛠️  Development mode started"
	@echo "   Auto-reload enabled for both frontend and backend"

# Manual database seeding
seed:
	@echo "🌱 Running database seeding..."
	docker-compose exec postgres psql -U admin -d cooking_blog -f /docker-entrypoint-initdb.d/03-seed-data.sql
	@echo "✅ Database seeded!"

# Show service status
status:
	@echo "📊 Service Status:"
	docker-compose ps
	@echo ""
	@echo "🔍 Health Check:"
	@curl -s http://localhost:3001/api/health 2>/dev/null && echo "✅ Backend API: Healthy" || echo "❌ Backend API: Not responding"
	@curl -s http://localhost:3000 2>/dev/null >/dev/null && echo "✅ Frontend: Healthy" || echo "❌ Frontend: Not responding"

# Security Commands

# Run security audit and vulnerability scan
security-check:
	@echo "🔒 Running security checks..."
	@echo "📋 Checking for vulnerabilities in dependencies:"
	@cd server && npm audit || true
	@cd client && npm audit || true
	@echo ""
	@echo "🔍 Checking for hardcoded secrets:"
	@if grep -r "password.*=" --include="*.js" --include="*.ts" --include="*.json" --exclude="*.example" . 2>/dev/null | grep -v "node_modules" | grep -v "\.git" | grep -v "Makefile"; then \
		echo "⚠️  Found potential hardcoded secrets!"; \
	else \
		echo "✅ No hardcoded secrets found"; \
	fi
	@echo ""
	@echo "📁 Checking .env files are not committed:"
	@if [ -f .env ]; then \
		echo "⚠️  .env file exists - ensure it's in .gitignore"; \
	else \
		echo "✅ No .env file in repository"; \
	fi

# Generate secure password
generate-password:
	@echo "🔐 Generating secure password..."
	@if command -v openssl >/dev/null 2>&1; then \
		echo "Generated password: $$(openssl rand -base64 32)"; \
	elif command -v python3 >/dev/null 2>&1; then \
		python3 -c "import secrets, string; print('Generated password:', ''.join(secrets.choice(string.ascii_letters + string.digits + '!@#$$%^&*') for _ in range(32)))"; \
	else \
		echo "Please install openssl or python3 to generate secure passwords"; \
		echo "Or use: https://passwordsgenerator.net/"; \
	fi

# Run npm audit on all packages
audit:
	@echo "🔍 Running security audit on all packages..."
	@echo "📦 Auditing server packages:"
	@cd server && npm audit
	@echo ""
	@echo "📦 Auditing client packages:"
	@cd client && npm audit
	@echo ""
	@echo "📦 Auditing root packages:"
	@npm audit || true

# Setup production environment
prod-setup:
	@echo "🔧 Setting up production environment..."
	@if [ ! -f .env.production ]; then \
		cp .env.production.example .env.production; \
		echo "✅ Created .env.production file from template"; \
		echo "📝 IMPORTANT: Edit .env.production with secure values before deployment!"; \
		echo "🔐 Use 'make generate-password' to generate secure passwords"; \
	else \
		echo "⚠️  .env.production file already exists"; \
	fi
	@echo ""
	@echo "📋 Production deployment checklist:"
	@echo "  1. Update POSTGRES_PASSWORD with a secure value"
	@echo "  2. Update POSTGRES_USER (don't use 'admin')"
	@echo "  3. Set VITE_API_URL to your production domain"
	@echo "  4. Review SECURITY_CHECKLIST.md"
	@echo "  5. Deploy with: docker-compose -f docker-compose.yml -f docker-compose.prod.yml --env-file .env.production up -d"
