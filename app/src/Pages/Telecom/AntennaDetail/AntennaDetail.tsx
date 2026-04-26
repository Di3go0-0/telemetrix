import { useParams, Link } from 'react-router';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from 'recharts';
import { Card } from '../../../Components/Card';
import { LiveValue } from '../../../Components/LiveValue';
import { ChartCard } from '../../../Components/ChartCard';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { AlertBadge } from '../../../Components/AlertBadge';
import { ExportButton } from '../../../Components/ExportButton';
import { mockTelecomTowers } from '../../../Data';
import { formatDate, formatPercent } from '../../../Utils';
import styles from './AntennaDetail.module.css';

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

export const AntennaDetail = () => {
  const { id } = useParams<{ id: string }>();
  const tower = mockTelecomTowers.find((t) => t.id === id);

  if (!tower) {
    return (
      <div className={styles.notFound}>
        <h2>Torre no encontrada</h2>
        <Link to="/app/telecom">Volver al dashboard</Link>
      </div>
    );
  }

  const env = tower.environment;
  const ene = tower.energy;
  const str = tower.structure;
  const sec = tower.security;
  const eq = tower.equipment;

  return (
    <div className={styles.detail}>
      <div className={styles.breadcrumb}>
        <Link to="/app/telecom">Telecom</Link>
        <span>/</span>
        <span>{tower.name}</span>
      </div>

      <div className={styles.titleRow}>
        <div>
          <h1 className={styles.pageTitle}>{tower.name}</h1>
          <p className={styles.location}>{towerTypeLabels[tower.type]} - {tower.location}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          <ExportButton label="Exportar" format="PDF" />
          <StatusIndicator status={tower.overallStatus} />
        </div>
      </div>

      {/* ===== Ambiente ===== */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Ambiente</h2>
        <div className={styles.metricsRow}>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Temperatura</span><span className={styles.metricValue}><LiveValue base={env.temperature} variance={1.5} suffix="°C" /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Humedad</span><span className={styles.metricValue}><LiveValue base={env.humidity} variance={2} suffix="%" decimals={0} /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Humo</span><span className={`${styles.metricValue} ${env.smokeDetected ? styles.danger : ''}`}>{env.smokeDetected ? 'Detectado' : 'Normal'}</span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Inundacion</span><span className={`${styles.metricValue} ${env.floodDetected ? styles.danger : ''}`}>{env.floodDetected ? 'Detectada' : 'Normal'}</span></div></Card>
        </div>
        <div className={styles.chartsRow}>
          <ChartCard title="Temperatura" subtitle="°C - 30 dias">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={env.temperatureHistory}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} /><YAxis stroke="var(--color-text-muted)" fontSize={11} /><Tooltip contentStyle={tooltipStyle} /><Line type="monotone" dataKey="value" stroke="var(--color-chart-4)" strokeWidth={2} dot={false} name="Temp" /></LineChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Humedad" subtitle="% - 30 dias">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={env.humidityHistory}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} /><YAxis stroke="var(--color-text-muted)" fontSize={11} /><Tooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey="value" stroke="var(--color-chart-1)" fill="var(--color-chart-1)" fillOpacity={0.1} strokeWidth={2} name="Humedad" /></AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* ===== Energia ===== */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Energia</h2>
        <div className={styles.metricsRow}>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Voltaje</span><span className={styles.metricValue}><LiveValue base={ene.voltage} variance={3} suffix="V" decimals={0} /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Corriente</span><span className={styles.metricValue}><LiveValue base={ene.current} variance={1} suffix="A" /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Consumo</span><span className={styles.metricValue}><LiveValue base={ene.consumption} variance={0.3} suffix=" kWh" /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Bateria</span><span className={`${styles.metricValue} ${ene.batteryLevel < 25 ? styles.danger : ''}`}>{ene.batteryLevel}%</span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Salud Bateria</span><span className={`${styles.metricValue} ${ene.batteryHealth < 75 ? styles.warn : ''}`}>{formatPercent(ene.batteryHealth)}</span></div></Card>
          {ene.fuelLevel !== undefined && <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Combustible</span><span className={`${styles.metricValue} ${ene.fuelLevel < 25 ? styles.danger : ''}`}>{ene.fuelLevel}%</span></div></Card>}
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Red Electrica</span><span className={`${styles.metricValue} ${ene.powerFailure ? styles.danger : ''}`}>{ene.powerFailure ? 'FALLA' : 'Normal'}</span></div></Card>
        </div>
        <div className={styles.chartsRow}>
          <ChartCard title="Consumo" subtitle="kWh - 30 dias">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ene.consumptionHistory}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} /><YAxis stroke="var(--color-text-muted)" fontSize={11} /><Tooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey="value" stroke="var(--color-chart-3)" fill="var(--color-chart-3)" fillOpacity={0.1} strokeWidth={2} name="kWh" /></AreaChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Bateria" subtitle="% - 30 dias">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ene.batteryHistory}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} /><YAxis stroke="var(--color-text-muted)" fontSize={11} domain={[0, 100]} /><Tooltip contentStyle={tooltipStyle} /><Line type="monotone" dataKey="value" stroke="var(--color-chart-2)" strokeWidth={2} dot={false} name="Bateria" /></LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* ===== Estructura ===== */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Estructura</h2>
        <div className={styles.metricsRow}>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Vibracion</span><span className={styles.metricValue}><LiveValue base={str.vibration} variance={0.8} suffix=" mm/s" /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Inclinacion</span><span className={styles.metricValue}><LiveValue base={str.tilt} variance={0.05} suffix="°" decimals={2} /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Tension</span><span className={styles.metricValue}>{str.strain} kN</span></div></Card>
        </div>
        <div className={styles.chartsRow}>
          <ChartCard title="Vibracion" subtitle="mm/s - 30 dias">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={str.vibrationHistory}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} /><YAxis stroke="var(--color-text-muted)" fontSize={11} /><Tooltip contentStyle={tooltipStyle} /><Line type="monotone" dataKey="value" stroke="var(--color-chart-5)" strokeWidth={2} dot={false} name="Vibracion" /></LineChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Inclinacion" subtitle="grados - 30 dias">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={str.tiltHistory}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} /><YAxis stroke="var(--color-text-muted)" fontSize={11} /><Tooltip contentStyle={tooltipStyle} /><Line type="monotone" dataKey="value" stroke="var(--color-chart-6)" strokeWidth={2} dot={false} name="Inclinacion" /></LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* ===== Seguridad ===== */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Seguridad</h2>
        <div className={styles.metricsRow}>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Puerta</span><span className={`${styles.metricValue} ${sec.doorOpen ? styles.danger : ''}`}>{sec.doorOpen ? 'ABIERTA' : 'Cerrada'}</span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Movimiento</span><span className={`${styles.metricValue} ${sec.motionDetected ? styles.warn : ''}`}>{sec.motionDetected ? 'Detectado' : 'Sin actividad'}</span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Intrusion Cable</span><span className={`${styles.metricValue} ${sec.cableIntrusionDetected ? styles.danger : ''}`}>{sec.cableIntrusionDetected ? 'ALERTA' : 'Normal'}</span></div></Card>
        </div>
        <Card>
          <h3 className={styles.subTitle}>Registro de Accesos</h3>
          <div className={styles.accessLog}>
            {sec.accessLog.map((entry, i) => (
              <div key={i} className={styles.accessEntry}>
                <span className={styles.accessTime}>{new Date(entry.timestamp).toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                <span className={`${styles.accessPerson} ${entry.person === 'Desconocido' ? styles.danger : ''}`}>{entry.person}</span>
                <span className={styles.accessAction}>{entry.action}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* ===== Equipos ===== */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Estado de Equipos</h2>
        <div className={styles.metricsRow}>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Router</span><StatusIndicator status={eq.routerStatus} /></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>CPU</span><span className={styles.metricValue}><LiveValue base={eq.routerCpu} variance={5} suffix="%" decimals={0} /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Memoria</span><span className={styles.metricValue}><LiveValue base={eq.routerMemory} variance={3} suffix="%" decimals={0} /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Temp Router</span><span className={styles.metricValue}><LiveValue base={eq.routerTemperature} variance={2} suffix="°C" decimals={0} /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Latencia</span><span className={styles.metricValue}><LiveValue base={eq.linkLatency} variance={5} suffix="ms" decimals={0} /></span></div></Card>
          <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Paquetes Perdidos</span><span className={styles.metricValue}><LiveValue base={eq.linkPacketLoss} variance={0.5} suffix="%" /></span></div></Card>
        </div>

        <Card>
          <h3 className={styles.subTitle}>Antenas</h3>
          <div className={styles.antennaList}>
            {eq.antennas.map((ant) => (
              <div key={ant.id} className={styles.antennaRow}>
                <StatusIndicator status={ant.status} />
                <span className={styles.antennaName}>{ant.name}</span>
                <span className={styles.antennaStat}>{ant.signalStrength} dBm</span>
                <span className={styles.antennaStat}>{ant.bandwidth} Mbps</span>
                <span className={styles.antennaStat}>{formatPercent(ant.uptime)} uptime</span>
              </div>
            ))}
          </div>
        </Card>

        <div className={styles.chartsRow}>
          <ChartCard title="CPU Router" subtitle="% - 30 dias">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={eq.cpuHistory}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} /><YAxis stroke="var(--color-text-muted)" fontSize={11} domain={[0, 100]} /><Tooltip contentStyle={tooltipStyle} /><Line type="monotone" dataKey="value" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} name="CPU" /></LineChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Latencia de Enlace" subtitle="ms - 30 dias">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={eq.latencyHistory}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => v.slice(5)} /><YAxis stroke="var(--color-text-muted)" fontSize={11} /><Tooltip contentStyle={tooltipStyle} /><Line type="monotone" dataKey="value" stroke="var(--color-chart-4)" strokeWidth={2} dot={false} name="Latencia" /></LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* ===== Info General ===== */}
      <div className={styles.infoRow}>
        <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Ultimo Mantenimiento</span><span className={styles.metricValue}>{formatDate(tower.lastMaintenance)}</span></div></Card>
        <Card padding="sm"><div className={styles.metric}><span className={styles.metricLabel}>Proximo Mantenimiento</span><span className={styles.metricValue}>{formatDate(tower.nextMaintenance)}</span></div></Card>
      </div>

      {tower.alerts.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Alertas</h2>
          <div className={styles.alertsList}>
            {tower.alerts.map((alert) => (
              <Card key={alert.id} padding="sm">
                <div className={styles.alertItem}>
                  <AlertBadge severity={alert.severity} />
                  <div><p className={styles.alertTitle}>{alert.title}</p><p className={styles.alertMsg}>{alert.message}</p></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
