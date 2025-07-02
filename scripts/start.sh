#!/bin/bash

# Startup script for Cooking Blog Docker setup

set -e

echo "🍳 Starting Cooking Blog setup..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose > /dev/null 2>&1; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose and try again."
    exit 1
fi

echo "✅ Docker is running"

# Function to setup environment
setup_env() {
    echo "📝 Setting up environment files..."
    
    # Server environment
    if [ ! -f server/.env ]; then
        cp server/.env.example server/.env
        echo "✅ Created server/.env from template"
    fi
    
    # Client environment
    if [ ! -f client/.env ]; then
        cp client/.env.example client/.env
        echo "✅ Created client/.env from template"
    fi
}

# Function to start development environment
start_dev() {
    echo "🚀 Starting development environment..."
    setup_env
    docker-compose -f docker-compose.dev.yml up --build
}

# Function to start production environment
start_prod() {
    echo "🚀 Starting production environment..."
    setup_env
    docker-compose -f docker-compose.prod.yml up --build
}

# Function to initialize database
init_db() {
    echo "🗄️ Initializing database..."
    docker-compose up postgres -d
    echo "⏳ Waiting for database to be ready..."
    sleep 15
    docker-compose exec server npx prisma db push
    docker-compose exec server npm run db:seed
    echo "✅ Database initialized successfully"
}

# Function to clean up
cleanup() {
    echo "🧹 Cleaning up Docker resources..."
    docker-compose -f docker-compose.dev.yml down -v 2>/dev/null || true
    docker-compose -f docker-compose.prod.yml down -v 2>/dev/null || true
    docker-compose down -v 2>/dev/null || true
    docker system prune -f
    echo "✅ Cleanup complete"
}

# Function to show logs
show_logs() {
    docker-compose logs -f
}

# Function to show help
show_help() {
    echo "Cooking Blog Docker Setup Script"
    echo ""
    echo "Usage: ./start.sh [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  dev      Start development environment"
    echo "  prod     Start production environment"
    echo "  init     Initialize database only"
    echo "  clean    Clean up all Docker resources"
    echo "  logs     Show logs from all services"
    echo "  help     Show this help message"
    echo ""
    echo "Examples:"
    echo "  ./start.sh dev       # Start development with hot reload"
    echo "  ./start.sh prod      # Start production environment"
    echo "  ./start.sh clean     # Clean up everything"
}

# Main script logic
case "${1:-help}" in
    "dev")
        start_dev
        ;;
    "prod")
        start_prod
        ;;
    "init")
        init_db
        ;;
    "clean")
        cleanup
        ;;
    "logs")
        show_logs
        ;;
    "help"|*)
        show_help
        ;;
esac
