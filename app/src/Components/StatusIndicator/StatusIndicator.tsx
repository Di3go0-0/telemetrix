import type { StatusLevel } from '../../Types';
import styles from './StatusIndicator.module.css';

interface Props {
  status: StatusLevel;
  label?: string;
}

const statusLabels: Record<StatusLevel, string> = {
  online: 'En linea',
  offline: 'Desconectado',
  degraded: 'Degradado',
  maintenance: 'Mantenimiento',
};

export const StatusIndicator = ({ status, label }: Props) => {
  return (
    <span className={`${styles.indicator} ${styles[status]}`}>
      <span className={styles.dot} />
      {label ?? statusLabels[status]}
    </span>
  );
};
