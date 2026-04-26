import { useState, useRef, useEffect } from 'react';
import { AlertBadge } from '../AlertBadge';
import { useAuth } from '../../Contexts/Auth';
import { mockTelecomAlerts, mockFishFarmAlerts, mockWorkOrders } from '../../Data';
import type { Alert } from '../../Types';
import styles from './Notifications.module.css';

const workOrderAlerts: Alert[] = mockWorkOrders
  .filter((wo) => wo.status === 'pending' && wo.assignedTechnicianId === 'tech-001')
  .map((wo) => ({
    id: `wo-alert-${wo.id}`,
    title: `Nueva orden: ${wo.title}`,
    message: `${wo.clientName} - ${wo.siteName} - ${wo.scheduledDate}`,
    severity: wo.priority === 'high' ? 'critical' as const : 'warning' as const,
    timestamp: `${wo.scheduledDate}T08:00:00`,
    acknowledged: false,
  }));

const getAlertsForRole = (role: string): Alert[] => {
  if (role === 'admin') return [...mockTelecomAlerts, ...mockFishFarmAlerts];
  if (role === 'telecom') return mockTelecomAlerts;
  if (role === 'technician') return workOrderAlerts;
  return mockFishFarmAlerts;
};

export const Notifications = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const alerts = user ? getAlertsForRole(user.role) : [];
  const unread = alerts.filter((a) => !a.acknowledged).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className={styles.wrapper} ref={ref}>
      <button className={styles.bell} onClick={() => setOpen((p) => !p)} aria-label="Notificaciones">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unread > 0 && <span className={styles.badge}>{unread}</span>}
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.dropdownHeader}>
            <span className={styles.dropdownTitle}>Notificaciones</span>
            <span className={styles.unreadCount}>{unread} sin leer</span>
          </div>
          <div className={styles.list}>
            {alerts.length === 0 && (
              <p className={styles.empty}>Sin notificaciones</p>
            )}
            {alerts.map((alert) => (
              <div key={alert.id} className={`${styles.item} ${!alert.acknowledged ? styles.unread : ''}`}>
                <AlertBadge severity={alert.severity} />
                <div className={styles.itemContent}>
                  <p className={styles.itemTitle}>{alert.title}</p>
                  <p className={styles.itemMsg}>{alert.message}</p>
                  <span className={styles.itemTime}>
                    {new Date(alert.timestamp).toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
