import { useNavigate } from 'react-router';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar,
} from 'recharts';
import { StatCard } from '../../../Components/StatCard';
import { ChartCard } from '../../../Components/ChartCard';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { AlertBadge } from '../../../Components/AlertBadge';
import { Card } from '../../../Components/Card';
import { mockTelecomSites, mockTelecomAlerts } from '../../../Data';
import styles from './TelecomDashboard.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

export const TelecomDashboard = () => {
  const navigate = useNavigate();
  const allAntennas = mockTelecomSites.flatMap((s) => s.antennas);
  const online = allAntennas.filter((a) => a.status === 'online').length;
  const offline = allAntennas.filter((a) => a.status === 'offline').length;
  const avgSignal = Math.round(
    allAntennas.filter((a) => a.status !== 'offline').reduce((sum, a) => sum + a.signalStrength, 0) /
    allAntennas.filter((a) => a.status !== 'offline').length,
  );
  const activeAlerts = mockTelecomAlerts.filter((a) => !a.acknowledged).length;

  const signalData = allAntennas[0].signalHistory.map((point, i) => {
    const entry: Record<string, string | number> = { timestamp: point.timestamp.slice(5) };
    allAntennas.filter((a) => a.status !== 'offline').forEach((ant) => {
      entry[ant.name] = ant.signalHistory[i]?.value ?? 0;
    });
    return entry;
  });

  const bandwidthData = allAntennas
    .filter((a) => a.status !== 'offline')
    .map((ant) => ({
      name: ant.name,
      bandwidth: ant.bandwidth,
    }));

  const chartColors = [
    'var(--color-chart-1)', 'var(--color-chart-2)', 'var(--color-chart-3)',
    'var(--color-chart-4)', 'var(--color-chart-5)', 'var(--color-chart-6)',
  ];

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.pageTitle}>Monitoreo Telecomunicaciones</h1>

      <div className={styles.statsGrid}>
        <StatCard title="Total Antenas" value={allAntennas.length} variant="default" />
        <StatCard title="En Linea" value={online} variant="success" />
        <StatCard title="Desconectadas" value={offline} variant="danger" />
        <StatCard title="Senal Promedio" value={`${avgSignal} dBm`} variant="default" />
        <StatCard title="Alertas Activas" value={activeAlerts} variant="warning" />
      </div>

      <div className={styles.sitesGrid}>
        {mockTelecomSites.map((site) => (
          <Card key={site.id}>
            <div className={styles.siteHeader}>
              <div>
                <h3 className={styles.siteName}>{site.name}</h3>
                <span className={styles.siteRegion}>{site.region}</span>
              </div>
              <StatusIndicator status={site.overallStatus} />
            </div>
            <div className={styles.antennaList}>
              {site.antennas.map((ant) => (
                <div
                  key={ant.id}
                  className={styles.antennaItem}
                  onClick={() => navigate(`/telecom/antenna/${ant.id}`)}
                >
                  <div className={styles.antennaInfo}>
                    <StatusIndicator status={ant.status} />
                    <span className={styles.antennaName}>{ant.name}</span>
                  </div>
                  <div className={styles.antennaMetrics}>
                    <span>{ant.status !== 'offline' ? `${ant.signalStrength} dBm` : '---'}</span>
                    <span>{ant.status !== 'offline' ? `${ant.bandwidth} Mbps` : '---'}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        <ChartCard title="Historial de Senal" subtitle="Ultimos 30 dias (dBm)">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={signalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              {allAntennas.filter((a) => a.status !== 'offline').map((ant, i) => (
                <Area
                  key={ant.id}
                  type="monotone"
                  dataKey={ant.name}
                  stroke={chartColors[i % chartColors.length]}
                  fill={chartColors[i % chartColors.length]}
                  fillOpacity={0.1}
                  strokeWidth={2}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Ancho de Banda Actual" subtitle="Mbps por antena">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bandwidthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-text-muted)" fontSize={12} />
              <YAxis stroke="var(--color-text-muted)" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="bandwidth" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className={styles.alertsSection}>
        <h2 className={styles.sectionTitle}>Alertas Recientes</h2>
        <div className={styles.alertsList}>
          {mockTelecomAlerts.map((alert) => (
            <Card key={alert.id} padding="sm">
              <div className={styles.alertItem}>
                <div className={styles.alertLeft}>
                  <AlertBadge severity={alert.severity} />
                  <div>
                    <p className={styles.alertTitle}>{alert.title}</p>
                    <p className={styles.alertMsg}>{alert.message}</p>
                  </div>
                </div>
                <span className={styles.alertTime}>
                  {new Date(alert.timestamp).toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
