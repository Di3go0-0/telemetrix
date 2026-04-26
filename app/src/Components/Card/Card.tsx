import type { ReactNode } from 'react';
import styles from './Card.module.css';

interface Props {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
}

export const Card = ({ children, className = '', padding = 'md' }: Props) => {
  const classes = `${styles.card} ${styles[padding]} ${className}`.trim();

  return <div className={classes}>{children}</div>;
};
