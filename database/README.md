# Database Management

This folder contains all database-related files for the Culinary Chronicles food blog.

## Structure

```text
database/
├── init/                   # Auto-run initialization scripts (PostgreSQL)
│   ├── 01-setup-database.sql   # Set up user permissions
│   ├── 02-create-tables.sql    # Create database schema
│   └── 03-seed-data.sql        # Insert sample blog posts
├── seeds/                  # Manual seeding utilities
│   ├── seed-data.sql          # Raw SQL seed data
│   └── prisma-seed.ts         # TypeScript/Prisma seed script
├── scripts/               # Utility scripts
│   └── direct-seed.mjs       # Node.js seeding script
└── README.md              # This file
```

## Automatic Database Setup

When you start the Docker containers for the first time, PostgreSQL will automatically:

1. Create the database and user (via Docker Compose environment variables)
2. Run all `.sql` files in the `init/` folder in alphabetical order:
   - Set up user permissions
   - Create the blog_posts table
   - Insert sample blog post data with Unsplash images

## Manual Database Operations

### Fresh Start

To completely reset the database:

```bash
# Stop containers and remove volumes
docker-compose down -v

# Restart (will trigger automatic setup)
docker-compose up -d
```

### Manual Seeding

If you need to manually seed the database:

```bash
# Using SQL file
docker-compose exec postgres psql -U admin -d cooking_blog -f /docker-entrypoint-initdb.d/03-seed-data.sql

# Or using the Node.js script
cd database/scripts
node direct-seed.mjs
```

## Sample Data

The database includes 5 sample blog posts:

- Perfect Homemade Pizza Dough
- Creamy Mushroom Risotto
- Classic French Croissants
- Authentic Thai Green Curry
- Artisanal Sourdough Bread

All images are sourced from Unsplash with proper licensing.

## Production Notes

- In production, replace the `init/02-create-tables.sql` with proper Prisma migrations
- The init scripts only run when the database is first created
- Consider using proper database migration tools for schema changes
- Backup your database regularly in production environments
