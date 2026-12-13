import React, { useEffect, useCallback } from 'react';
import { FlatList, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { MOCK_DATA } from '../data/mockData';
import OptimizedCard from '../components/OptimizedCard';
import { PerformanceMonitor } from '../utils/PerformanceMonitor';
import { useOptimizedData } from '../hooks/useOptimizedData';

const ITEM_HEIGHT = 320 + 8 + 8;

export default function OptimizedList() {
  const { data, loading } = useOptimizedData(MOCK_DATA);

  // Count screen renders and measure mount-to-ready time.
  PerformanceMonitor.logRenderCount('OptimizedList');

  useEffect(() => {
    PerformanceMonitor.startTimer('OptimizedList-Mount');
  }, []);

  useEffect(() => {
    if (!loading) {
      PerformanceMonitor.endTimer('OptimizedList-Mount');
      console.log('OptimizedList render count:', PerformanceMonitor.getRenderCount('OptimizedList'));
    }
  }, [loading]);

  const getItemLayout = useCallback((_, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  }), []);

  const renderItem = useCallback(({ item }) => (
    <OptimizedCard item={item} />
  ), []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>Optimizing images...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.success}>
        <Text style={styles.successText}>
          ✅ This tab is optimized for maximum performance
        </Text>
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        removeClippedSubviews
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        initialNumToRender={10}
        windowSize={10}
        getItemLayout={getItemLayout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  success: {
    backgroundColor: '#4caf50',
    padding: 12,
    alignItems: 'center',
  },
  successText: {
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
