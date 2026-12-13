import React, { useState, useEffect } from 'react';
import { FlatList, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { MOCK_DATA } from '../data/mockData';
import HeavyCard from '../components/HeavyCard';
import { PerformanceMonitor } from '../utils/PerformanceMonitor';

/**
 * UnoptimizedList Screen
 *
 * STATUS: 100% COMPLETE - USE AS IS ✅
 *
 * This screen demonstrates performance problems:
 * - No image optimization (large 800x600 images)
 * - No React.memo (cards re-render unnecessarily)
 * - No useMemo (expensive calculations on every render)
 * - Poor FlatList configuration
 * - No getItemLayout (FlatList must measure every item)
 *
 * Compare this with OptimizedList to see the difference!
 */
export default function UnoptimizedList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Track render count
  PerformanceMonitor.logRenderCount('UnoptimizedList');

  useEffect(() => {
    // Measure mount time
    PerformanceMonitor.startTimer('UnoptimizedList-Mount');

    // Simulate loading delay
    setTimeout(() => {
      setData(MOCK_DATA);
      setLoading(false);
      PerformanceMonitor.endTimer('UnoptimizedList-Mount');
    }, 100);

    return () => {
      console.log('Unoptimized Render Count:', PerformanceMonitor.getRenderCount('UnoptimizedList'));
    };
  }, []);

  const renderItem = ({ item }) => <HeavyCard item={item} />;

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Loading unoptimized list...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.warning}>
        <Text style={styles.warningText}>
          ⚠️ This tab is intentionally slow to demonstrate performance problems
        </Text>
      </View>

      {/* ❌ BAD: Minimal FlatList props, no optimization */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        // Missing performance props:
        // - removeClippedSubviews
        // - maxToRenderPerBatch
        // - updateCellsBatchingPeriod
        // - initialNumToRender
        // - windowSize
        // - getItemLayout
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  warning: {
    backgroundColor: '#ff9800',
    padding: 12,
    alignItems: 'center',
  },
  warningText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  listContent: {
    paddingVertical: 8,
  },
});
