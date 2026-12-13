import { useState, useEffect, useMemo } from 'react';
import { ImageOptimizer } from '../utils/ImageOptimizer';

/**
 * Prepare list rows once per input dataset and optimize their images.
 * Returns formatted data immediately while image processing is in progress.
 */
export function useOptimizedData(rawData = []) {
  const formattedData = useMemo(() => {
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const priceFormatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    });

    return rawData.map((item) => {
      const itemDate = new Date(item.date);
      const wordCount = (item.description || '').trim().split(/\s+/).filter(Boolean).length;

      return {
        ...item,
        formattedDate: Number.isNaN(itemDate.getTime())
          ? 'Date unavailable'
          : dateFormatter.format(itemDate),
        formattedPrice: priceFormatter.format(Number(item.price) || 0),
        readTime: `${Math.max(1, Math.ceil(wordCount / 200))} min read`,
        isNew: !Number.isNaN(itemDate.getTime()) &&
          Date.now() - itemDate.getTime() < 7 * 24 * 60 * 60 * 1000,
      };
    });
  }, [rawData]);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    const optimizeImages = async () => {
      try {
        const optimizedItems = await Promise.all(
          formattedData.map(async (item) => {
            const optimizedImage = await ImageOptimizer.optimizeForList(item.image, 400);
            return { ...item, optimizedImage };
          })
        );

        if (!cancelled) setData(optimizedItems);
      } catch (error) {
        console.warn('Could not optimize every list image; using original images.', error);
        if (!cancelled) setData(formattedData);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    if (formattedData.length === 0) {
      setData([]);
      setLoading(false);
    } else {
      optimizeImages();
    }

    return () => {
      cancelled = true;
    };
  }, [formattedData]);

  return { data, loading };
}
