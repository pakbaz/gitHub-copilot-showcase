import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const client = new Client({
  host: 'localhost',
  port: 5432,
  user: 'admin',
  password: 'password',
  database: 'cooking_blog',
});

// Update image URLs to use Unsplash food photos
const imageUpdates = [
  {
    slug: 'perfect-homemade-pizza-dough',
    image: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=800&h=600&fit=crop&crop=center&q=80'
  },
  {
    slug: 'creamy-mushroom-risotto',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&h=600&fit=crop&crop=center&q=80'
  },
  {
    slug: 'classic-french-croissants',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop&crop=center&q=80'
  },
  {
    slug: 'spicy-thai-green-curry',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&h=600&fit=crop&crop=center&q=80'
  },
  {
    slug: 'artisan-sourdough-bread',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&h=600&fit=crop&crop=center&q=80'
  }
];

async function updateImages() {
  try {
    await client.connect();
    console.log('🖼️  Updating blog post images with real food photos...');
    
    for (const update of imageUpdates) {
      await client.query(
        'UPDATE blog_posts SET image = $1 WHERE slug = $2',
        [update.image, update.slug]
      );
      console.log(`   ✅ Updated ${update.slug}`);
    }
    
    console.log('🎉 All images updated successfully!');
    
    // Verify updates
    const result = await client.query('SELECT title, slug, image FROM blog_posts ORDER BY "createdAt" DESC');
    console.log('\n📋 Updated posts:');
    result.rows.forEach(post => {
      console.log(`   - ${post.title}: ${post.image}`);
    });
    
  } catch (error) {
    console.error('❌ Error updating images:', error);
  } finally {
    await client.end();
  }
}

updateImages();
