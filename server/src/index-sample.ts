import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/images', express.static(path.join(__dirname, '../public/images')));

// Sample data (would normally come from database)
const samplePosts = [
  {
    id: 'sample-1',
    title: 'Perfect Homemade Pizza Dough',
    slug: 'perfect-homemade-pizza-dough',
    description: 'Learn how to make restaurant-quality pizza dough at home with just a few simple ingredients.',
    content: `# Perfect Homemade Pizza Dough

Making pizza dough from scratch is easier than you think! This recipe will give you a perfectly chewy, flavorful crust that's better than any store-bought version.

## Ingredients
- 3 cups all-purpose flour
- 1 packet (2¼ tsp) active dry yeast
- 1 tsp salt
- 1 tbsp olive oil
- 1 cup warm water
- 1 tsp sugar

## Instructions

1. **Activate the yeast**: In a small bowl, combine warm water, sugar, and yeast. Let sit for 5-10 minutes until foamy.

2. **Mix the dough**: In a large bowl, combine flour and salt. Make a well in the center and add the yeast mixture and olive oil.

3. **Knead**: Mix until a dough forms, then knead on a floured surface for 8-10 minutes until smooth and elastic.

4. **First rise**: Place in an oiled bowl, cover, and let rise for 1 hour until doubled in size.

5. **Shape and use**: Punch down, divide if making multiple pizzas, and roll out to desired thickness.

## Tips
- For best flavor, let the dough rise slowly in the refrigerator overnight
- Don't overload with toppings - less is more!
- Preheat your oven to the highest temperature (usually 500°F) with a pizza stone if you have one

This dough freezes beautifully for up to 3 months. Just thaw in the refrigerator overnight before using.`,
    image: '/api/images/pizza-dough.svg',
    author: 'Chef Maria',
    createdAt: new Date('2025-06-20').toISOString(),
    published: true
  },
  {
    id: 'sample-2',
    title: 'Creamy Mushroom Risotto',
    slug: 'creamy-mushroom-risotto',
    description: 'A rich and creamy mushroom risotto that\'s perfect for a cozy dinner. Made with arborio rice and fresh mushrooms.',
    content: `# Creamy Mushroom Risotto

This luxurious mushroom risotto is the perfect comfort food. The key to great risotto is patience and constant stirring to release the starches from the rice.

## Ingredients
- 1½ cups arborio rice
- 6 cups warm chicken or vegetable broth
- 1 lb mixed mushrooms (cremini, shiitake, oyster)
- 1 medium onion, finely chopped
- 3 cloves garlic, minced
- ½ cup dry white wine
- ¼ cup butter
- ¼ cup grated Parmesan cheese
- 2 tbsp olive oil
- Fresh thyme
- Salt and pepper to taste

## Instructions

1. **Prepare mushrooms**: Heat olive oil in a large pan, sauté mushrooms until golden. Season and set aside.

2. **Start the risotto**: In the same pan, melt 2 tbsp butter. Add onion and cook until translucent. Add garlic and rice, stirring for 2 minutes.

3. **Add wine**: Pour in wine and stir until absorbed.

4. **Add broth gradually**: Add warm broth one ladle at a time, stirring constantly. Wait until each addition is absorbed before adding more.

5. **Finish**: After 18-20 minutes, rice should be creamy but still have bite. Stir in remaining butter, Parmesan, and sautéed mushrooms.

6. **Serve**: Garnish with fresh thyme and extra Parmesan.

## Pro Tips
- Keep your broth warm throughout cooking
- Don't rush - good risotto takes time and attention
- The rice should be creamy, not mushy
- Serve immediately for best texture`,
    image: '/api/images/mushroom-risotto.svg',
    author: 'Chef Antonio',
    createdAt: new Date('2025-06-18').toISOString(),
    published: true
  },
  {
    id: 'sample-3',
    title: 'Classic French Croissants',
    slug: 'classic-french-croissants',
    description: 'Master the art of making buttery, flaky croissants from scratch. This detailed guide will walk you through the lamination process.',
    content: `# Classic French Croissants

Making croissants is a labor of love that requires patience and technique. The result is worth every fold and turn - buttery, flaky pastries that melt in your mouth.

## Ingredients

### For the dough:
- 500g strong white flour
- 10g salt
- 80g caster sugar
- 10g fresh yeast (or 5g dried)
- 300ml cold milk
- 250g cold unsalted butter (for lamination)

## The Process

### Day 1: Make the dough
1. Mix flour, salt, and sugar in a large bowl
2. Dissolve yeast in cold milk
3. Combine wet and dry ingredients to form a dough
4. Knead briefly, wrap, and refrigerate overnight

### Day 2: Lamination
1. **Prepare butter block**: Pound cold butter into a 20cm square
2. **Envelope fold**: Roll dough into a cross, place butter in center, fold corners over
3. **First turn**: Roll into rectangle, fold in thirds like a letter
4. **Rest**: Chill 30 minutes between each turn
5. **Repeat**: Complete 3 turns total

### Day 3: Shape and bake
1. Roll dough to 40cm x 20cm
2. Cut into triangles
3. Roll from wide end to point
4. Prove for 2-3 hours until doubled
5. Egg wash and bake at 200°C for 15-20 minutes

## Essential Tips
- Keep everything cold during lamination
- Don't rush the proving process
- Steam in the oven for the first 10 minutes
- Practice makes perfect!

The key to great croissants is maintaining distinct layers of butter and dough. Take your time and enjoy the process.`,
    image: '/api/images/french-croissants.svg',
    author: 'Chef Pierre',
    createdAt: new Date('2025-06-15').toISOString(),
    published: true
  }
];

// Routes

// Get all blog posts (paginated)
app.get('/api/posts', async (req, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    const publishedPosts = samplePosts
      .filter(post => post.published)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const posts = publishedPosts.slice(offset, offset + limit);
    const total = publishedPosts.length;

    res.json({
      posts: posts.map(post => ({
        id: post.id,
        title: post.title,
        slug: post.slug,
        description: post.description,
        image: post.image,
        author: post.author,
        createdAt: post.createdAt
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
    
    const post = samplePosts.find(p => p.slug === slug && p.published);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ error: 'Failed to fetch post' });
  }
});

// Get recent posts for sidebar/featured section
app.get('/api/posts/recent/:count', async (req, res) => {
  try {
    const count = parseInt(req.params.count) || 5;
    
    const posts = samplePosts
      .filter(post => post.published)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, count)
      .map(post => ({
        id: post.id,
        title: post.title,
        slug: post.slug,
        image: post.image,
        createdAt: post.createdAt
      }));

    res.json(posts);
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
  console.log(`\n🗄️  Database: Using sample data (Prisma connection issue)`);
  console.log(`💡 See SEEDING_INSTRUCTIONS.md for database setup help`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...');
  process.exit(0);
});
