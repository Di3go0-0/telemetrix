import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../Card';
import { ChartCard } from '../ChartCard';
import { StatusIndicator } from '../StatusIndicator';
import { AlertBadge } from '../AlertBadge';
import type { FishFarm } from '../../Types';
import { formatNumber } from '../../Utils';
import styles from './MonitorPreview.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

interface Props {
  farm: FishFarm;
}

export const FishFarmPreview = ({ farm }: Props) => {
  const ponds = farm.ponds;
  const totalStock = ponds.reduce((s, p) => s + p.currentStock, 0);
  const alerts = ponds.flatMap((p) => p.alerts);

  return (
    <div className={styles.preview}>
      <div className={styles.headerRow}>
        <h3 className={styles.towerName}>{farm.name}</h3>
        <StatusIndicator status={farm.overallStatus} />
      </div>
      <span className={styles.meta}>{farm.location}</span>

      <div className={styles.pondGrid}>
        {ponds.map((pond) => (
          <Card key={pond.id} padding="sm">
            <div className={styles.pondCard}>
              <div className={styles.pondHeader}>
                <span className={styles.pondName}>{pond.name}</span>
                <StatusIndicator status={pond.status} />
              </div>
              <span className={styles.pondSpecies}>{pond.species}</span>
              <div className={styles.frontsGrid} style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                <div className={styles.front}>
                  <span className={styles.frontTitle}>Temp</span>
                  <span className={pond.waterQuality.temperature > 20 ? styles.warn : ''}>{pond.waterQuality.temperature}°C</span>
                </div>
                <div className={styles.front}>
                  <span className={styles.frontTitle}>O₂</span>
                  <span className={pond.waterQuality.oxygen < 5 ? styles.danger : ''}>{pond.waterQuality.oxygen} mg/L</span>
                </div>
                <div className={styles.front}>
                  <span className={styles.frontTitle}>pH</span>
                  <span className={pond.waterQuality.ph > 8.5 || pond.waterQuality.ph < 6.5 ? styles.warn : ''}>{pond.waterQuality.ph}</span>
                </div>
                <div className={styles.front}>
                  <span className={styles.frontTitle}>Stock</span>
                  <span>{formatNumber(pond.currentStock)}</span>
                </div>
              </div>
              {pond.alerts.length > 0 && (
                <div className={styles.pondAlerts}>
                  {pond.alerts.map((a) => <AlertBadge key={a.id} severity={a.severity} label={a.title} />)}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.statsRow}>
        <span className={styles.subTitle}>Resumen: {ponds.length} estanques, {formatNumber(totalStock)} peces, {alerts.length} alertas</span>
      </div>

      <div className={styles.chartsRow}>
        <ChartCard title="Temperatura" subtitle="°C - 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ponds[0].temperatureHistory.map((p, i) => {
              const entry: Record<string, string | number> = { timestamp: p.timestamp.slice(5) };
              ponds.forEach((pond) => { entry[pond.name] = pond.temperatureHistory[i]?.value ?? 0; });
              return entry;
            })}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={10} />
              <YAxis stroke="var(--color-text-muted)" fontSize={10} />
              <Tooltip contentStyle={tooltipStyle} />
              {ponds.map((pond, i) => (
                <Line key={pond.id} type="monotone" dataKey={pond.name} stroke={`var(--color-chart-${i + 1})`} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Oxigeno Disuelto" subtitle="mg/L - 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ponds[0].oxygenHistory.map((p, i) => {
              const entry: Record<string, string | number> = { timestamp: p.timestamp.slice(5) };
              ponds.forEach((pond) => { entry[pond.name] = pond.oxygenHistory[i]?.value ?? 0; });
              return entry;
            })}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={10} />
              <YAxis stroke="var(--color-text-muted)" fontSize={10} />
              <Tooltip contentStyle={tooltipStyle} />
              {ponds.map((pond, i) => (
                <Line key={pond.id} type="monotone" dataKey={pond.name} stroke={`var(--color-chart-${i + 1})`} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};
