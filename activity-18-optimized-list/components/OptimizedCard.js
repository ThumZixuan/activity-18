import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { PerformanceMonitor } from '../utils/PerformanceMonitor';

/**
 * TODO #3: Wrap the default export in `React.memo` so identical-prop renders
 * are skipped. Keep the JSX exactly as-is — the card already uses pre-formatted
 * fields from the parent (`item.formattedPrice`, `item.formattedDate`,
 * `item.readTime`, `item.isNew`) and consumes `item.optimizedImage` when the
 * parent has filled it in.
 *
 * Verify: With React DevTools or `PerformanceMonitor.logRenderCount('Card')`,
 * scrolling the optimized list shows far fewer card re-renders than the
 * unoptimized version.
 */

function OptimizedCard({ item }) {
  PerformanceMonitor.logRenderCount('OptimizedCard');
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.optimizedImage || item.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          {item.isNew && (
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
          <Text style={styles.price}>{item.formattedPrice}</Text>
          <Text style={styles.date}>{item.formattedDate}</Text>
        </View>

        <View style={styles.meta}>
          <Text style={styles.metaText}>⭐ {item.rating} ({item.reviews})</Text>
          <Text style={styles.metaText}>{item.readTime}</Text>
        </View>
      </View>
    </View>
  );
}

export default React.memo(OptimizedCard);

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
    height: 320,
  },
  image: {
    width: '100%',
    height: 160,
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
