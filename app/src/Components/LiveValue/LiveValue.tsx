import { useEffect, useRef } from 'react';
import { useLiveValue } from '../../Hooks';
import styles from './LiveValue.module.css';

interface Props {
  base: number;
  variance?: number;
  interval?: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export const LiveValue = ({ base, variance = 0.5, interval = 3000, suffix = '', decimals = 1, className = '' }: Props) => {
  const value = useLiveValue(base, variance, interval);
  const ref = useRef<HTMLSpanElement>(null);
  const prevRef = useRef(base);

  useEffect(() => {
    if (ref.current && prevRef.current !== value) {
      ref.current.classList.remove(styles.flash);
      void ref.current.offsetWidth;
      ref.current.classList.add(styles.flash);
      prevRef.current = value;
    }
  }, [value]);

  return (
    <span ref={ref} className={`${styles.live} ${className}`}>
      {value.toFixed(decimals)}{suffix}
      <span className={styles.dot} />
    </span>
  );
};
