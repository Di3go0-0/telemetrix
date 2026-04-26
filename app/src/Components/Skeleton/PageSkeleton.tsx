import { Skeleton } from './Skeleton';
import styles from './PageSkeleton.module.css';

export const PageSkeleton = () => {
  return (
    <div className={styles.page}>
      <Skeleton variant="text" width="200px" height="28px" />
      <div className={styles.statsRow}>
        <Skeleton variant="card" count={4} />
      </div>
      <div className={styles.chartsRow}>
        <Skeleton variant="chart" count={2} />
      </div>
      <Skeleton variant="chart" height="200px" />
    </div>
  );
};
