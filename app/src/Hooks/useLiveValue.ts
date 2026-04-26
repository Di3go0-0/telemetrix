import { useState, useEffect } from 'react';

export const useLiveValue = (baseValue: number, variance: number = 0.5, intervalMs: number = 3000): number => {
  const [value, setValue] = useState(baseValue);

  useEffect(() => {
    const timer = setInterval(() => {
      setValue((prev) => {
        const delta = (Math.random() - 0.5) * variance * 2;
        const next = prev + delta;
        const diff = Math.abs(next - baseValue);
        if (diff > variance * 3) return baseValue + (Math.random() - 0.5) * variance;
        return Math.round(next * 10) / 10;
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [baseValue, variance, intervalMs]);

  return value;
};
