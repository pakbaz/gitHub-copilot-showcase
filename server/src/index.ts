import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { Client } from 'pg';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Database client
const dbClient = new Client({
  host: process.env.POSTGRES_HOST || 'postgres',
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  user: process.env.POSTGRES_USER || 'admin',
  password: process.env.POSTGRES_PASSWORD || 'password',
  database: process.env.POSTGRES_DB || 'cooking_blog',
});

// Connect to database
dbClient.connect().catch(console.error);

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/images', express.static(path.join(__dirname, '../public/images')));

// Routes

// Get all blog posts (paginated)
app.get('/api/posts', async (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    // Get total count
    const countResult = await dbClient.query('SELECT COUNT(*) as count FROM blog_posts WHERE published = true');
    const total = parseInt(countResult.rows[0].count);

    // Get paginated posts
    const postsResult = await dbClient.query(
      `SELECT id, title, slug, description, image, author, "createdAt" 
       FROM blog_posts 
       WHERE published = true 
       ORDER BY "createdAt" DESC 
       LIMIT $1 OFFSET $2`,
      [limit, offset]
    );

    res.json({
      posts: postsResult.rows.map(post => ({
        id: post.id,
        title: post.title,
        slug: post.slug,
        description: post.description,
        image: post.image,
        author: post.author,
        createdAt: post.createdAt.toISOString()
      })),
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total,
        limit
      }
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// Get single blog post by slug
app.get('/api/posts/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    
    const result = await dbClient.query(
      'SELECT * FROM blog_posts WHERE slug = $1 AND published = true',
      [slug]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const post = result.rows[0];
    res.json({
      id: post.id,
      title: post.title,
      slug: post.slug,
      description: post.description,
      content: post.content,
      image: post.image,
      author: post.author,
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
      published: post.published
    });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ error: 'Failed to fetch post' });
  }
});

// Get recent posts for sidebar/featured section
app.get('/api/posts/recent/:count', async (req, res) => {
  try {
    const count = parseInt(req.params.count) || 5;
    
    const result = await dbClient.query(
      `SELECT id, title, slug, image, "createdAt" 
       FROM blog_posts 
       WHERE published = true 
       ORDER BY "createdAt" DESC 
       LIMIT $1`,
      [count]
    );

    res.json(result.rows.map(post => ({
      id: post.id,
      title: post.title,
      slug: post.slug,
      image: post.image,
      createdAt: post.createdAt.toISOString()
    })));
  } catch (error) {
    console.error('Error fetching recent posts:', error);
    res.status(500).json({ error: 'Failed to fetch recent posts' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints:`);
  console.log(`   GET /api/posts - List all posts`);
  console.log(`   GET /api/posts/:slug - Get single post`);
  console.log(`   GET /api/posts/recent/:count - Get recent posts`);
  console.log(`   GET /api/health - Health check`);
  console.log(`\n🗄️  Database: Connected to PostgreSQL`);
  console.log(`� Data source: PostgreSQL database`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  await dbClient.end();
  process.exit(0);
});
