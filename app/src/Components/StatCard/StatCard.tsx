import type { ReactNode } from 'react';
import styles from './StatCard.module.css';

interface Props {
  title: string;
  value: string | number;
  change?: number;
  icon?: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export const StatCard = ({
  title,
  value,
  change,
  icon,
  variant = 'default',
}: Props) => {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>
      <div className={styles.value}>{value}</div>
      {change !== undefined && (
        <div className={`${styles.change} ${isPositive ? styles.positive : styles.negative}`}>
          <span className={styles.arrow}>{isPositive ? '\u2191' : '\u2193'}</span>
          <span>{Math.abs(change)}%</span>
          <span className={styles.period}>vs mes anterior</span>
        </div>
      )}
    </div>
  );
};
