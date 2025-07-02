/**
 * Database Seeding Script
 * 
 * This script seeds the PostgreSQL database with sample blog posts
 * containing real Unsplash food images. All image URLs are embedded
 * directly in the post data for easy deployment.
 * 
 * Usage: node direct-seed.mjs
 */

import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const client = new Client({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  user: process.env.POSTGRES_USER || 'admin',
  password: process.env.POSTGRES_PASSWORD || 'password',
  database: process.env.POSTGRES_DB || 'cooking_blog',
});

const samplePosts = [
  {
    id: 'clr1a2b3c4d5e6f7g8h9i0j1k',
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
    image: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=800&h=600&fit=crop&crop=center&q=80',
    author: 'Chef Maria',
    createdAt: new Date('2025-06-20').toISOString(),
    published: true
  },
  {
    id: 'clr2a2b3c4d5e6f7g8h9i0j1k',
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
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&h=600&fit=crop&crop=center&q=80',
    author: 'Chef Antonio',
    createdAt: new Date('2025-06-18').toISOString(),
    published: true
  },
  {
    id: 'clr3a2b3c4d5e6f7g8h9i0j1k',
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
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop&crop=center&q=80',
    author: 'Chef Pierre',
    createdAt: new Date('2025-06-15').toISOString(),
    published: true
  },
  {
    id: 'clr4a2b3c4d5e6f7g8h9i0j1k',
    title: 'Spicy Thai Green Curry',
    slug: 'spicy-thai-green-curry',
    description: 'An authentic Thai green curry recipe with fresh herbs and coconut milk. Customize with your favorite protein and vegetables.',
    content: `# Spicy Thai Green Curry

This vibrant green curry is packed with fresh herbs and aromatic spices. It's surprisingly easy to make at home and infinitely customizable.

## Ingredients

### For the curry paste:
- 10-15 green chilies
- 4 shallots
- 6 cloves garlic
- 2-inch piece galangal
- 2 lemongrass stalks
- 4 kaffir lime leaves
- 1 bunch cilantro with roots
- 1 tsp coriander seeds
- 1 tsp cumin seeds
- 1 tsp white peppercorns

### For the curry:
- 2 cans coconut milk
- 500g chicken thigh (or tofu/vegetables)
- 2 Thai eggplants, quartered
- 100g green beans
- 2 tbsp fish sauce
- 2 tbsp palm sugar
- Thai basil leaves
- Red chilies for garnish

## Instructions

1. **Make the paste**: Toast whole spices, then pound all paste ingredients in a mortar and pestle until smooth (or use a food processor).

2. **Start the curry**: Heat thick coconut cream in a wok, fry 3-4 tbsp curry paste until fragrant.

3. **Add protein**: Add chicken, cook until nearly done.

4. **Build the curry**: Add remaining coconut milk, bring to a simmer. Add harder vegetables first.

5. **Season**: Add fish sauce and palm sugar to taste. The curry should be spicy, salty, and slightly sweet.

6. **Finish**: Add softer vegetables and Thai basil in the last few minutes.

7. **Serve**: With jasmine rice and extra chilies on the side.

## Cooking Notes
- Fresh curry paste makes all the difference
- Adjust spice level by varying the chilies
- Don't boil coconut milk vigorously or it will separate
- Thai basil has a different flavor than regular basil

This curry is even better the next day as the flavors meld together beautifully.`,
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&h=600&fit=crop&crop=center&q=80',
    author: 'Chef Siriporn',
    createdAt: new Date('2025-06-12').toISOString(),
    published: true
  },
  {
    id: 'clr5a2b3c4d5e6f7g8h9i0j1k',
    title: 'Artisan Sourdough Bread',
    slug: 'artisan-sourdough-bread',
    description: 'Learn to bake incredible sourdough bread with a crispy crust and open crumb. Includes starter maintenance tips.',
    content: `# Artisan Sourdough Bread

There's nothing quite like homemade sourdough bread. This recipe will help you create bakery-quality loaves with a crispy crust and complex flavor.

## Before You Start
You'll need an active sourdough starter that's been fed and is bubbly and doubled in size.

## Ingredients
- 100g active sourdough starter
- 375g water
- 500g bread flour
- 10g salt

## Timeline (2 days)

### Day 1 - Evening
**Autolyse (6:00 PM)**
1. Mix flour and water until just combined
2. Cover and rest for 30-60 minutes

**Mix (7:00 PM)**
1. Add starter and salt to the autolyse
2. Mix by hand until well combined
3. Perform 4 sets of stretch and folds, 30 minutes apart

**Bulk Fermentation**
Continue until dough is 50% larger (usually 4-6 hours at room temperature)

### Day 2 - Morning
**Pre-shape (8:00 AM)**
1. Turn dough onto lightly floured surface
2. Shape into a round, rest 20-30 minutes

**Final Shape**
Shape into a boule or batard, place seam-side up in banneton

**Final Proof**
Proof for 3-4 hours at room temperature, or overnight in refrigerator

**Bake**
1. Preheat Dutch oven to 475°F
2. Score the dough
3. Bake covered 20 minutes, uncovered 20-25 minutes
4. Cool completely before slicing

## Success Tips
- Temperature affects timing - warmer = faster fermentation
- Look for the dough's signals, not just the clock
- A good sourdough takes time - don't rush the process
- Steam is crucial for crust development

The most important ingredient in sourdough is patience. Each loaf teaches you something new!`,
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&h=600&fit=crop&crop=center&q=80',
    author: 'Chef Emma',
    createdAt: new Date('2025-06-10').toISOString(),
    published: true
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Connecting to database...');
    await client.connect();

    console.log('🗑️  Clearing existing data...');
    await client.query('DELETE FROM blog_posts');

    console.log('📝 Inserting sample posts...');
    for (const post of samplePosts) {
      await client.query(
        `INSERT INTO blog_posts (id, title, slug, description, content, image, author, "createdAt", "updatedAt", published) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          post.id,
          post.title,
          post.slug,
          post.description,
          post.content,
          post.image,
          post.author,
          post.createdAt,
          post.createdAt, // updatedAt same as createdAt
          post.published
        ]
      );
    }

    console.log('✅ Database seeded successfully!');
    
    // Verify the data
    const result = await client.query('SELECT COUNT(*) as count FROM blog_posts');
    console.log(`📊 Total posts in database: ${result.rows[0].count}`);

    const posts = await client.query('SELECT title, author, "createdAt" FROM blog_posts ORDER BY "createdAt" DESC');
    console.log('📋 Posts inserted:');
    posts.rows.forEach(post => {
      console.log(`   - ${post.title} by ${post.author} (${post.createdAt.toDateString()})`);
    });

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await client.end();
  }
}

seedDatabase();
