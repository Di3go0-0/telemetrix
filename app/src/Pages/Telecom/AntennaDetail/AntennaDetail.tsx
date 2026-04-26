import { useParams, Link } from 'react-router';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../../../Components/Card';
import { ChartCard } from '../../../Components/ChartCard';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { AlertBadge } from '../../../Components/AlertBadge';
import { mockTelecomSites } from '../../../Data';
import { formatDate, formatPercent } from '../../../Utils';
import styles from './AntennaDetail.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

export const AntennaDetail = () => {
  const { id } = useParams<{ id: string }>();
  const allAntennas = mockTelecomSites.flatMap((s) => s.antennas);
  const antenna = allAntennas.find((a) => a.id === id);
  const site = mockTelecomSites.find((s) => s.antennas.some((a) => a.id === id));

  if (!antenna || !site) {
    return (
      <div className={styles.notFound}>
        <h2>Antena no encontrada</h2>
        <Link to="/telecom">Volver al dashboard</Link>
      </div>
    );
  }

  return (
    <div className={styles.detail}>
      <div className={styles.breadcrumb}>
        <Link to="/telecom">Telecom</Link>
        <span>/</span>
        <span>{antenna.name}</span>
      </div>

      <div className={styles.titleRow}>
        <div>
          <h1 className={styles.pageTitle}>{antenna.name}</h1>
          <p className={styles.location}>{antenna.location} - {site.name}</p>
        </div>
        <StatusIndicator status={antenna.status} />
      </div>

      <div className={styles.metricsGrid}>
        <Card padding="sm">
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Senal</span>
            <span className={styles.metricValue}>{antenna.signalStrength} dBm</span>
          </div>
        </Card>
        <Card padding="sm">
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Ancho de Banda</span>
            <span className={styles.metricValue}>{antenna.bandwidth} Mbps</span>
          </div>
        </Card>
        <Card padding="sm">
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Uptime</span>
            <span className={styles.metricValue}>{formatPercent(antenna.uptime)}</span>
          </div>
        </Card>
        <Card padding="sm">
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Ultimo Mantenimiento</span>
            <span className={styles.metricValue}>{formatDate(antenna.lastMaintenance)}</span>
          </div>
        </Card>
        <Card padding="sm">
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Proximo Mantenimiento</span>
            <span className={styles.metricValue}>{formatDate(antenna.nextMaintenance)}</span>
          </div>
        </Card>
      </div>

      <div className={styles.chartsGrid}>
        <ChartCard title="Historial de Senal" subtitle="dBm - ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={antenna.signalHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Historial de Bandwidth" subtitle="Mbps - ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={antenna.bandwidthHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {antenna.alerts.length > 0 && (
        <div className={styles.alertsSection}>
          <h2 className={styles.sectionTitle}>Alertas</h2>
          <div className={styles.alertsList}>
            {antenna.alerts.map((alert) => (
              <Card key={alert.id} padding="sm">
                <div className={styles.alertItem}>
                  <AlertBadge severity={alert.severity} />
                  <div className={styles.alertContent}>
                    <p className={styles.alertTitle}>{alert.title}</p>
                    <p className={styles.alertMsg}>{alert.message}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
