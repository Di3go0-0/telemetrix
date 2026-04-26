import type { AlertSeverity } from '../../Types';
import styles from './AlertBadge.module.css';

interface Props {
  severity: AlertSeverity;
  label?: string;
}

const severityLabels: Record<AlertSeverity, string> = {
  critical: 'Critico',
  warning: 'Advertencia',
  info: 'Info',
};

export const AlertBadge = ({ severity, label }: Props) => {
  return (
    <span className={`${styles.badge} ${styles[severity]}`}>
      {label ?? severityLabels[severity]}
    </span>
  );
};
