/**
 * Mock Data Generator
 *
 * STATUS: 100% COMPLETE - USE AS IS ✅
 *
 * Generates 1000+ items with realistic data:
 * - Random images (unsplash placeholders)
 * - Dates spanning last year
 * - Prices between $10-$500
 * - Descriptions with varying lengths
 *
 * Total dataset: ~200KB
 * Perfect for testing list performance
 */

const CATEGORIES = ['Technology', 'Fashion', 'Food', 'Travel', 'Sports', 'Music', 'Art', 'Books'];

const TITLES = [
  'Amazing Product',
  'Premium Quality',
  'Best Seller',
  'Limited Edition',
  'New Arrival',
  'Exclusive Deal',
  'Top Rated',
  'Customer Favorite',
];

const DESCRIPTIONS = [
  'This is an exceptional product with outstanding features that will exceed your expectations. Made with premium materials and designed for maximum comfort and durability.',
  'Experience the difference with our carefully crafted item. Perfect for daily use and built to last. You won\'t find better quality anywhere else.',
  'A must-have addition to your collection. Features innovative design and superior craftsmanship. Limited stock available.',
  'Discover the perfect blend of style and functionality. Expertly designed with attention to every detail. Satisfaction guaranteed.',
  'Transform your experience with this remarkable product. Carefully selected materials ensure longevity and performance.',
];

/**
 * Generate random image URL from Unsplash
 * Each image is 800x600 by default (intentionally large for performance testing)
 */
function getRandomImage(index) {
  const imageId = 1000 + (index % 50); // Cycle through 50 different images
  return `https://picsum.photos/seed/${imageId}/800/600`;
}

/**
 * Generate random date within last year
 */
function getRandomDate() {
  const now = Date.now();
  const oneYearAgo = now - (365 * 24 * 60 * 60 * 1000);
  const randomTime = oneYearAgo + Math.random() * (now - oneYearAgo);
  return new Date(randomTime).toISOString();
}

/**
 * Generate 1000+ mock items for testing
 */
export function generateMockData(count = 1000) {
  const data = [];

  for (let i = 0; i < count; i++) {
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const title = `${TITLES[Math.floor(Math.random() * TITLES.length)]} - ${category}`;
    const description = DESCRIPTIONS[Math.floor(Math.random() * DESCRIPTIONS.length)];
    const price = (Math.random() * 490 + 10).toFixed(2); // $10 - $500

    data.push({
      id: i + 1,
      title,
      description,
      category,
      price: parseFloat(price),
      date: getRandomDate(),
      image: getRandomImage(i),
      rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 - 5.0
      reviews: Math.floor(Math.random() * 1000),
    });
  }

  return data;
}

// Export pre-generated dataset
export const MOCK_DATA = generateMockData(1000);

// Export smaller dataset for testing
export const SMALL_DATASET = generateMockData(50);
