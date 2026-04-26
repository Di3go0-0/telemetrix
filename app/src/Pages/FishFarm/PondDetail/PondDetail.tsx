import { useParams, Link } from 'react-router';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../../../Components/Card';
import { ChartCard } from '../../../Components/ChartCard';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { AlertBadge } from '../../../Components/AlertBadge';
import { ExportButton } from '../../../Components/ExportButton';
import { mockFishFarm } from '../../../Data';
import { formatNumber, formatPercent } from '../../../Utils';
import styles from './PondDetail.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

const qualityClass = (value: number, low: number, high: number) => {
  if (value < low || value > high) return styles.qualityBad;
  return styles.qualityGood;
};

export const PondDetail = () => {
  const { id } = useParams<{ id: string }>();
  const pond = mockFishFarm.ponds.find((p) => p.id === id);

  if (!pond) {
    return (
      <div className={styles.notFound}>
        <h2>Estanque no encontrado</h2>
        <Link to="/app/fishfarm">Volver al dashboard</Link>
      </div>
    );
  }

  const wq = pond.waterQuality;
  const stockPercent = Math.round((pond.currentStock / pond.capacity) * 100);

  const qualityMetrics = [
    { label: 'Temperatura', value: `${wq.temperature}°C`, status: qualityClass(wq.temperature, 10, 20) },
    { label: 'Oxigeno', value: `${wq.oxygen} mg/L`, status: qualityClass(wq.oxygen, 5, 12) },
    { label: 'pH', value: `${wq.ph}`, status: qualityClass(wq.ph, 6.5, 8.5) },
    { label: 'Turbidez', value: `${wq.turbidity} NTU`, status: qualityClass(wq.turbidity, 0, 25) },
    { label: 'Amoniaco', value: `${wq.ammonia} mg/L`, status: qualityClass(wq.ammonia, 0, 0.05) },
    { label: 'Salinidad', value: `${wq.salinity} ppt`, status: '' },
  ];

  return (
    <div className={styles.detail}>
      <div className={styles.breadcrumb}>
        <Link to="/app/fishfarm">Piscifactoria</Link>
        <span>/</span>
        <span>{pond.name}</span>
      </div>

      <div className={styles.titleRow}>
        <div>
          <h1 className={styles.pageTitle}>{pond.name}</h1>
          <p className={styles.species}>{pond.species}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          <ExportButton label="Exportar" format="PDF" />
          <StatusIndicator status={pond.status} />
        </div>
      </div>

      <div className={styles.topGrid}>
        <Card>
          <h3 className={styles.cardTitle}>Calidad del Agua</h3>
          <div className={styles.qualityGrid}>
            {qualityMetrics.map((m) => (
              <div key={m.label} className={styles.qualityItem}>
                <span className={styles.qualityLabel}>{m.label}</span>
                <span className={`${styles.qualityValue} ${m.status}`}>{m.value}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className={styles.cardTitle}>Poblacion</h3>
          <div className={styles.stockInfo}>
            <div className={styles.stockMain}>
              <span className={styles.stockValue}>{formatNumber(pond.currentStock)}</span>
              <span className={styles.stockLabel}>de {formatNumber(pond.capacity)} capacidad</span>
            </div>
            <div className={styles.stockBar}>
              <div className={styles.stockFill} style={{ width: `${stockPercent}%` }} />
            </div>
            <span className={styles.stockPercent}>{formatPercent(stockPercent)} de ocupacion</span>
          </div>
        </Card>
      </div>

      <div className={styles.chartsGrid}>
        <ChartCard title="Historial de Temperatura" subtitle="°C - ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={pond.temperatureHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="var(--color-chart-4)" strokeWidth={2} dot={false} name="Temperatura" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Historial de Oxigeno" subtitle="mg/L - ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={pond.oxygenHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} name="Oxigeno" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Historial de pH" subtitle="Ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={pond.phHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} domain={[6, 9]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} name="pH" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {pond.alerts.length > 0 && (
        <div className={styles.alertsSection}>
          <h2 className={styles.sectionTitle}>Alertas</h2>
          <div className={styles.alertsList}>
            {pond.alerts.map((alert) => (
              <Card key={alert.id} padding="sm">
                <div className={styles.alertItem}>
                  <AlertBadge severity={alert.severity} />
                  <div>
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
