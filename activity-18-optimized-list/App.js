import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import UnoptimizedList from './screens/UnoptimizedList';
import OptimizedList from './screens/OptimizedList';

const Tab = createBottomTabNavigator();

/**
 * Activity 18: Optimized List
 *
 * This app demonstrates performance optimization techniques:
 * - Image optimization with compression and resizing
 * - FlatList performance props (removeClippedSubviews, getItemLayout, etc.)
 * - React.memo for preventing unnecessary re-renders
 * - useMemo for expensive calculations
 * - Custom hooks for reusable optimization patterns
 *
 * STATUS: 100% COMPLETE - USE AS IS ✅
 *
 * Navigation setup with two tabs:
 * - Unoptimized: Shows performance problems (slow, laggy)
 * - Optimized: Your optimization work (you'll complete this!)
 */
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6200ee',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarActiveTintColor: '#6200ee',
          tabBarInactiveTintColor: '#888',
        }}
      >
        <Tab.Screen
          name="Unoptimized"
          component={UnoptimizedList}
          options={{
            title: 'Unoptimized (Slow)',
            headerTitle: 'Performance Demo - Unoptimized',
          }}
        />
        <Tab.Screen
          name="Optimized"
          component={OptimizedList}
          options={{
            title: 'Optimized (Fast)',
            headerTitle: 'Performance Demo - Optimized',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
