import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../Card';
import { ChartCard } from '../ChartCard';
import { StatusIndicator } from '../StatusIndicator';
import { AlertBadge } from '../AlertBadge';
import type { TelecomTower } from '../../Types';
import styles from './MonitorPreview.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

interface Props {
  tower: TelecomTower;
}

export const TelecomPreview = ({ tower }: Props) => {
  const env = tower.environment;
  const ene = tower.energy;
  const str = tower.structure;
  const sec = tower.security;
  const eq = tower.equipment;

  return (
    <div className={styles.preview}>
      <div className={styles.headerRow}>
        <h3 className={styles.towerName}>{tower.name}</h3>
        <StatusIndicator status={tower.overallStatus} />
      </div>
      <span className={styles.meta}>{tower.location}</span>

      <div className={styles.frontsGrid}>
        <div className={styles.front}>
          <span className={styles.frontTitle}>Ambiente</span>
          <div className={styles.row}><span>Temp</span><span className={env.temperature > 40 ? styles.warn : ''}>{env.temperature}°C</span></div>
          <div className={styles.row}><span>Humedad</span><span className={env.humidity > 80 ? styles.warn : ''}>{env.humidity}%</span></div>
        </div>
        <div className={styles.front}>
          <span className={styles.frontTitle}>Energia</span>
          <div className={styles.row}><span>Bateria</span><span className={ene.batteryLevel < 25 ? styles.danger : ''}>{ene.batteryLevel}%</span></div>
          <div className={styles.row}><span>Voltaje</span><span>{ene.voltage}V</span></div>
          {ene.powerFailure && <span className={styles.alertTag}>Falla electrica</span>}
        </div>
        <div className={styles.front}>
          <span className={styles.frontTitle}>Estructura</span>
          <div className={styles.row}><span>Vibracion</span><span className={str.vibration > 3 ? styles.warn : ''}>{str.vibration} mm/s</span></div>
          <div className={styles.row}><span>Inclinacion</span><span>{str.tilt}°</span></div>
        </div>
        <div className={styles.front}>
          <span className={styles.frontTitle}>Seguridad</span>
          <div className={styles.row}><span>Puerta</span><span className={sec.doorOpen ? styles.danger : ''}>{sec.doorOpen ? 'Abierta' : 'Cerrada'}</span></div>
          <div className={styles.row}><span>Acceso</span><span>{sec.lastAccessBy}</span></div>
        </div>
        <div className={styles.front}>
          <span className={styles.frontTitle}>Equipos</span>
          <div className={styles.row}><span>Router CPU</span><span className={eq.routerCpu > 80 ? styles.warn : ''}>{eq.routerCpu}%</span></div>
          <div className={styles.row}><span>Latencia</span><span className={eq.linkLatency > 30 ? styles.warn : ''}>{eq.linkLatency}ms</span></div>
        </div>
      </div>

      <div className={styles.antennaSection}>
        <span className={styles.subTitle}>Antenas</span>
        <div className={styles.antennaList}>
          {eq.antennas.map((ant) => (
            <div key={ant.id} className={styles.antennaRow}>
              <StatusIndicator status={ant.status} />
              <span className={styles.antennaName}>{ant.name}</span>
              <span className={styles.antStat}>{ant.signalStrength} dBm</span>
              <span className={styles.antStat}>{ant.bandwidth} Mbps</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.chartsRow}>
        <ChartCard title="Consumo Energetico" subtitle="kWh - 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ene.consumptionHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={10} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="var(--color-text-muted)" fontSize={10} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="var(--color-chart-3)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Bateria" subtitle="% - 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ene.batteryHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={10} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="var(--color-text-muted)" fontSize={10} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {tower.alerts.filter((a) => !a.acknowledged).length > 0 && (
        <div className={styles.alertsSection}>
          <span className={styles.subTitle}>Alertas activas</span>
          {tower.alerts.filter((a) => !a.acknowledged).map((alert) => (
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
      )}
    </div>
  );
};
