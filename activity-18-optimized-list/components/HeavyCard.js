import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

/**
 * HeavyCard Component
 *
 * STATUS: 100% COMPLETE - USE AS IS ✅
 *
 * Intentionally unoptimized card component for comparison:
 * - No React.memo (re-renders unnecessarily)
 * - No image optimization
 * - Expensive operations on every render
 * - Large image sizes
 *
 * This demonstrates what NOT to do. Compare with OptimizedCard.
 */
export default function HeavyCard({ item }) {
  // ❌ BAD: Expensive calculation on every render (no memoization)
  const formattedDate = new Date(item.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // ❌ BAD: More expensive formatting on every render
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(item.price);

  // ❌ BAD: String operations on every render
  const wordCount = item.description.split(' ').length;
  const readTime = `${Math.ceil(wordCount / 200)} min read`;

  // ❌ BAD: Date calculation on every render
  const isNew = Date.now() - new Date(item.date).getTime() < 7 * 24 * 60 * 60 * 1000;

  return (
    <View style={styles.card}>
      {/* ❌ BAD: Large unoptimized image (800x600) */}
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          {isNew && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          )}
        </View>

        <Text style={styles.category}>{item.category}</Text>

        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>{formattedPrice}</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>

        <View style={styles.meta}>
          <Text style={styles.metaText}>⭐ {item.rating} ({item.reviews})</Text>
          <Text style={styles.metaText}>{readTime}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  newBadge: {
    backgroundColor: '#4caf50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  newBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  category: {
    fontSize: 12,
    color: '#6200ee',
    marginBottom: 8,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaText: {
    fontSize: 12,
    color: '#999',
  },
});
