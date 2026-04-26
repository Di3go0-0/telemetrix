import { useNavigate } from 'react-router';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line,
} from 'recharts';
import { StatCard } from '../../../Components/StatCard';
import { ChartCard } from '../../../Components/ChartCard';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { AlertBadge } from '../../../Components/AlertBadge';
import { Card } from '../../../Components/Card';
import { mockTelecomTowers, mockTelecomAlerts } from '../../../Data';
import { formatPercent } from '../../../Utils';
import styles from './TelecomDashboard.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

const towerTypeLabels: Record<string, string> = {
  torre: 'Torre',
  'estacion-base': 'Estacion Base',
  shelter: 'Shelter',
};

export const TelecomDashboard = () => {
  const navigate = useNavigate();
  const towers = mockTelecomTowers;
  const allAntennas = towers.flatMap((t) => t.equipment.antennas);
  const activeAlerts = mockTelecomAlerts.filter((a) => !a.acknowledged).length;
  const criticalAlerts = mockTelecomAlerts.filter((a) => a.severity === 'critical' && !a.acknowledged).length;
  const avgBattery = Math.round(towers.reduce((s, t) => s + t.energy.batteryLevel, 0) / towers.length);
  const powerFailures = towers.filter((t) => t.energy.powerFailure).length;

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.pageTitle}>Monitoreo de Infraestructura</h1>

      <div className={styles.statsGrid}>
        <StatCard title="Torres / Sitios" value={towers.length} variant="default" />
        <StatCard title="Antenas Activas" value={allAntennas.filter((a) => a.status === 'online').length} variant="success" />
        <StatCard title="Alertas Criticas" value={criticalAlerts} variant="danger" />
        <StatCard title="Alertas Activas" value={activeAlerts} variant="warning" />
        <StatCard title="Bateria Promedio" value={formatPercent(avgBattery)} variant={avgBattery < 30 ? 'danger' : 'default'} />
        <StatCard title="Fallas Electricas" value={powerFailures} variant={powerFailures > 0 ? 'warning' : 'success'} />
      </div>

      <div className={styles.towersGrid}>
        {towers.map((tower) => (
          <Card key={tower.id}>
            <div className={styles.towerCard} onClick={() => navigate(`/app/telecom/tower/${tower.id}`)}>
              <div className={styles.towerHeader}>
                <div>
                  <h3 className={styles.towerName}>{tower.name}</h3>
                  <span className={styles.towerMeta}>{towerTypeLabels[tower.type]} - {tower.region}</span>
                </div>
                <StatusIndicator status={tower.overallStatus} />
              </div>

              <div className={styles.sensorGrid}>
                <div className={styles.sensorGroup}>
                  <span className={styles.sensorGroupTitle}>Ambiente</span>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Temp</span>
                    <span className={`${styles.sensorValue} ${tower.environment.temperature > 40 ? styles.sensorWarn : ''}`}>{tower.environment.temperature}°C</span>
                  </div>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Humedad</span>
                    <span className={`${styles.sensorValue} ${tower.environment.humidity > 80 ? styles.sensorWarn : ''}`}>{tower.environment.humidity}%</span>
                  </div>
                  {tower.environment.smokeDetected && <span className={styles.sensorAlert}>Humo</span>}
                  {tower.environment.floodDetected && <span className={styles.sensorAlert}>Inundacion</span>}
                </div>

                <div className={styles.sensorGroup}>
                  <span className={styles.sensorGroupTitle}>Energia</span>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Bateria</span>
                    <span className={`${styles.sensorValue} ${tower.energy.batteryLevel < 25 ? styles.sensorDanger : ''}`}>{tower.energy.batteryLevel}%</span>
                  </div>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Voltaje</span>
                    <span className={styles.sensorValue}>{tower.energy.voltage}V</span>
                  </div>
                  {tower.energy.powerFailure && <span className={styles.sensorAlert}>Falla electrica</span>}
                  {tower.energy.fuelLevel !== undefined && tower.energy.fuelLevel < 25 && (
                    <span className={styles.sensorAlert}>Combustible {tower.energy.fuelLevel}%</span>
                  )}
                </div>

                <div className={styles.sensorGroup}>
                  <span className={styles.sensorGroupTitle}>Estructura</span>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Vibracion</span>
                    <span className={`${styles.sensorValue} ${tower.structure.vibration > 3 ? styles.sensorWarn : ''}`}>{tower.structure.vibration} mm/s</span>
                  </div>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Inclinacion</span>
                    <span className={styles.sensorValue}>{tower.structure.tilt}°</span>
                  </div>
                </div>

                <div className={styles.sensorGroup}>
                  <span className={styles.sensorGroupTitle}>Seguridad</span>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Puerta</span>
                    <span className={`${styles.sensorValue} ${tower.security.doorOpen ? styles.sensorDanger : ''}`}>{tower.security.doorOpen ? 'Abierta' : 'Cerrada'}</span>
                  </div>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Acceso</span>
                    <span className={styles.sensorValue}>{tower.security.lastAccessBy}</span>
                  </div>
                </div>

                <div className={styles.sensorGroup}>
                  <span className={styles.sensorGroupTitle}>Equipos</span>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>CPU</span>
                    <span className={`${styles.sensorValue} ${tower.equipment.routerCpu > 80 ? styles.sensorWarn : ''}`}>{tower.equipment.routerCpu}%</span>
                  </div>
                  <div className={styles.sensorRow}>
                    <span className={styles.sensorLabel}>Latencia</span>
                    <span className={`${styles.sensorValue} ${tower.equipment.linkLatency > 30 ? styles.sensorWarn : ''}`}>{tower.equipment.linkLatency}ms</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        <ChartCard title="Consumo Energetico" subtitle="kWh - ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={towers[0].energy.consumptionHistory.map((p, i) => ({
              timestamp: p.timestamp.slice(5),
              [towers[0].name]: p.value,
              [towers[1].name]: towers[1].energy.consumptionHistory[i]?.value ?? 0,
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey={towers[0].name} stroke="var(--color-chart-1)" fill="var(--color-chart-1)" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey={towers[1].name} stroke="var(--color-chart-2)" fill="var(--color-chart-2)" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Nivel de Bateria" subtitle="% - ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={towers[0].energy.batteryHistory.map((p, i) => ({
              timestamp: p.timestamp.slice(5),
              [towers[0].name]: p.value,
              [towers[1].name]: towers[1].energy.batteryHistory[i]?.value ?? 0,
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey={towers[0].name} stroke="var(--color-chart-4)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey={towers[1].name} stroke="var(--color-chart-2)" strokeWidth={2} dot={false} />
            </LineChart>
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
