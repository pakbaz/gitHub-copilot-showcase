# The Culinary Chronicles - Food Blog

> **🔒 Security Notice**: This repository follows security best practices for public distribution. All sensitive credentials use environment variables and are never hardcoded. See [docs/SECURITY.md](./docs/SECURITY.md) for production security guidelines.

A beautiful, modern food blog built with React, Node.js, Express, and PostgreSQL. Features a clean, responsive design perfect for sharing cooking recipes, tips, and culinary stories.

## 🍳 Features

- **Beautiful Design**: Clean, modern interface with smooth animations and responsive layout
- **Recipe Management**: Blog posts with rich content, images, and metadata  
- **Database Integration**: PostgreSQL database with Prisma ORM
- **Search & Pagination**: Easy navigation through recipes
- **Author Attribution**: Each recipe includes author information
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **SEO Friendly**: Proper meta tags and semantic HTML structure
- **Auto-Seeding**: Database automatically populates with sample data on first startup

## 🛠 Tech Stack

### Frontend

- **React 18** with TypeScript
- **Material-UI (MUI)** for component library
- **React Router** for navigation
- **Axios** for API calls
- **React Markdown** for rich content rendering
- **Vite** for fast development and building

### Backend

- **Node.js** with Express
- **TypeScript** for type safety
- **Prisma** ORM for database management
- **PostgreSQL** for data storage
- **CORS** enabled for cross-origin requests

### DevOps

- **Docker** for containerization
- **Docker Compose** for multi-service orchestration
- **Automatic database seeding** on fresh installations

## 🚀 Quick Start (Recommended)

**Prerequisites:**

- Docker Desktop (Windows/Mac) or Docker Engine (Linux)
- Git

**Get started in 3 commands:**

```bash
# Clone and enter the project
git clone <repository-url> && cd cooking-blog

# Copy environment template (customize if needed)
cp .env.example .env

# Start everything (database will auto-seed with sample recipes)
docker-compose up -d
```

**That's it!** 🎉

- **Frontend**: <http://localhost:3000>
- **Backend API**: <http://localhost:3001>
- **Database**: Automatically seeded with 5 sample recipes

### Starting Fresh

To reset everything and start with a clean database:

```bash
# Stop and remove all data
docker-compose down -v

# Start fresh (will auto-seed again)
docker-compose up -d
```

### Security Note

This project follows security best practices:

- ✅ No hardcoded passwords in source code
- ✅ Environment variables for all configuration
- ✅ Separate dev/production configurations

See [docs/SECURITY.md](./docs/SECURITY.md) for production deployment guidelines.

## 📁 Project Structure

```text
cooking-blog/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   ├── types/          # TypeScript type definitions
│   │   └── theme.ts        # MUI theme configuration
│   ├── package.json
│   └── vite.config.ts
├── server/                 # Node.js backend
│   ├── src/
│   │   └── index.ts        # Express server
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   └── package.json
├── database/               # Database management
│   ├── init/              # Auto-run initialization scripts
│   ├── seeds/             # Manual seeding utilities
│   ├── scripts/           # Utility scripts
│   └── README.md          # Database documentation
├── docs/                  # Documentation
├── scripts/               # Helper scripts
└── package.json           # Root package.json with workspaces
```

## 🗄 Database

The application uses PostgreSQL with automatic seeding. When you start the containers for the first time:

1. Database and user are created automatically
2. Tables are created from the schema
3. Sample data is inserted with 5 delicious recipes

### Sample Recipes

- **Perfect Homemade Pizza Dough** - Classic Italian-style dough recipe
- **Creamy Mushroom Risotto** - Rich and creamy comfort food
- **Classic French Croissants** - Traditional laminated pastry
- **Authentic Thai Green Curry** - Fragrant and spicy curry
- **Artisanal Sourdough Bread** - Traditional fermented bread

All recipes include detailed instructions, ingredients, and beautiful Unsplash images.

## 🔧 Development Commands

### Docker Commands (Recommended)

```bash
# Start development environment (with hot reload)
docker-compose up -d

# Start production environment
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Reset everything (removes all data)
docker-compose down -v

# Rebuild containers
docker-compose up -d --build
```

### Local Development

If you prefer to run without Docker:

```bash
# Install dependencies
npm install

# Start PostgreSQL and create database
# Update server/.env with your database connection

# Run migrations and seed data
cd server
npm run db:push
npm run db:seed

# Start both frontend and backend
npm run dev
```

## 🎨 Design Features

- **Color Scheme**: Warm brown and orange tones perfect for food content
- **Typography**: Playfair Display for headings, Inter for body text
- **Layout**: Clean grid-based layout with proper spacing
- **Animations**: Smooth hover effects and transitions
- **Cards**: Elevated cards with hover animations for blog posts
- **Mobile-First**: Responsive design that works on all devices

## 🔌 API Endpoints

- `GET /api/posts` - Get paginated list of blog posts
- `GET /api/posts/:slug` - Get single blog post by slug
- `GET /api/posts/recent/:count` - Get recent posts
- `GET /api/health` - Health check endpoint

## 🚀 Deployment

### Quick Production Deployment

1. **Set up environment:**
   ```bash
   cp .env.production.example .env.production
   # Edit .env.production with your values
   ```

2. **Deploy:**
   ```bash
   docker-compose -f docker-compose.prod.yml --env-file .env.production up -d
   ```

3. **Verify:**
   ```bash
   curl -f https://your-domain.com/api/health
   ```

For detailed deployment instructions, see [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

### Docker Compose Files

- `docker-compose.yml` - Development setup with hot reload
- `docker-compose.prod.yml` - Production setup with optimized containers

## 🔧 Troubleshooting

### Common Issues

**Port conflicts:**
```bash
# Check what's using the ports
netstat -ano | findstr :3000
netstat -ano | findstr :3001
netstat -ano | findstr :5432
```

**Database connection issues:**
```bash
# Check containers
docker-compose ps

# View database logs
docker-compose logs postgres

# Reset database
docker-compose down -v && docker-compose up -d
```

For more troubleshooting help, see [docs/TROUBLESHOOTING.md](./docs/TROUBLESHOOTING.md).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Recipe content and inspiration from various culinary sources
- Images from Unsplash with proper licensing
- MUI for the excellent component library
- Prisma for the fantastic ORM experience

---

## Happy Cooking! 👨‍🍳👩‍🍳
