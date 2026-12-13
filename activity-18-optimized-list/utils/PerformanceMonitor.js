/**
 * Performance Monitor Utility
 *
 * STATUS: 100% COMPLETE - USE AS IS ✅
 *
 * Provides tools for measuring and tracking performance:
 * - Timer: Measure execution time of operations
 * - Render counter: Track component render counts
 * - Memory tracking: Monitor memory usage patterns
 *
 * Usage:
 *   PerformanceMonitor.startTimer('myOperation');
 *   // ... do work ...
 *   PerformanceMonitor.endTimer('myOperation');
 *
 *   PerformanceMonitor.logRenderCount('MyComponent');
 */

class PerformanceMonitorClass {
  constructor() {
    this.timers = new Map();
    this.renderCounts = new Map();
  }

  /**
   * Start timing an operation
   * @param {string} label - Name of the operation
   */
  startTimer(label) {
    this.timers.set(label, Date.now());
  }

  /**
   * End timing and log the duration
   * @param {string} label - Name of the operation
   * @returns {number} Duration in milliseconds
   */
  endTimer(label) {
    if (!this.timers.has(label)) {
      console.warn(`⚠️ Timer "${label}" was never started`);
      return 0;
    }

    const startTime = this.timers.get(label);
    const duration = Date.now() - startTime;

    console.log(`⏱️ ${label}: ${duration}ms`);
    this.timers.delete(label);

    return duration;
  }

  /**
   * Track component render count
   * @param {string} componentName - Name of the component
   */
  logRenderCount(componentName) {
    const currentCount = this.renderCounts.get(componentName) || 0;
    const newCount = currentCount + 1;
    this.renderCounts.set(componentName, newCount);

    // Log every 10 renders to avoid console spam
    if (newCount % 10 === 0) {
      console.log(`🔄 ${componentName} rendered ${newCount} times`);
    }
  }

  /**
   * Get render count for a component
   * @param {string} componentName - Name of the component
   * @returns {number} Number of renders
   */
  getRenderCount(componentName) {
    return this.renderCounts.get(componentName) || 0;
  }

  /**
   * Reset all performance tracking
   */
  reset() {
    this.timers.clear();
    this.renderCounts.clear();
    console.log('🔄 Performance monitor reset');
  }

  /**
   * Get performance summary
   * @returns {object} Summary of all tracking data
   */
  getSummary() {
    const summary = {
      activeTimers: Array.from(this.timers.keys()),
      renderCounts: Object.fromEntries(this.renderCounts),
    };

    console.log('📊 Performance Summary:', summary);
    return summary;
  }

  /**
   * Measure memory usage (approximation)
   * @returns {object} Memory usage stats
   */
  getMemoryUsage() {
    if (performance.memory) {
      return {
        usedJSHeapSize: (performance.memory.usedJSHeapSize / 1048576).toFixed(2) + ' MB',
        totalJSHeapSize: (performance.memory.totalJSHeapSize / 1048576).toFixed(2) + ' MB',
        limit: (performance.memory.jsHeapSizeLimit / 1048576).toFixed(2) + ' MB',
      };
    }
    return { message: 'Memory API not available' };
  }
}

// Export singleton instance
export const PerformanceMonitor = new PerformanceMonitorClass();

// Export class for testing
export default PerformanceMonitorClass;
