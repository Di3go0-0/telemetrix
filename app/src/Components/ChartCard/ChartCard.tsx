import type { ReactNode } from 'react';
import { Card } from '../Card';
import styles from './ChartCard.module.css';

interface Props {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const ChartCard = ({ title, subtitle, children }: Props) => {
  return (
    <Card>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      <div className={styles.chart}>{children}</div>
    </Card>
  );
};
