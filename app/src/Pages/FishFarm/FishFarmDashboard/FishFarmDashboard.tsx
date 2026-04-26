import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from 'recharts';
import { StatCard } from '../../../Components/StatCard';
import { ChartCard } from '../../../Components/ChartCard';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { AlertBadge } from '../../../Components/AlertBadge';
import { Card } from '../../../Components/Card';
import { Button } from '../../../Components/Button';
import { ExportButton } from '../../../Components/ExportButton';
import { useAuth } from '../../../Contexts/Auth';
import { mockFishFarm, mockFishFarmAlerts, mockAIReports } from '../../../Data';
import { formatNumber } from '../../../Utils';
import styles from './FishFarmDashboard.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

const chartColors = [
  'var(--color-chart-1)', 'var(--color-chart-2)', 'var(--color-chart-3)',
  'var(--color-chart-4)', 'var(--color-chart-5)',
];

const qualityScore = (pond: typeof mockFishFarm.ponds[0]) => {
  let score = 100;
  if (pond.waterQuality.oxygen < 5) score -= 30;
  else if (pond.waterQuality.oxygen < 6) score -= 15;
  if (pond.waterQuality.temperature > 20) score -= 20;
  else if (pond.waterQuality.temperature > 18) score -= 10;
  if (pond.waterQuality.ph < 6.5 || pond.waterQuality.ph > 8.5) score -= 15;
  if (pond.waterQuality.turbidity > 30) score -= 15;
  else if (pond.waterQuality.turbidity > 20) score -= 5;
  if (pond.waterQuality.ammonia > 0.05) score -= 10;
  return Math.max(0, score);
};

const scoreClass = (score: number) => {
  if (score >= 80) return styles.scoreGood;
  if (score >= 60) return styles.scoreWarn;
  return styles.scoreBad;
};

export const FishFarmDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const farm = mockFishFarm;
  const ponds = farm.ponds;
  const totalStock = ponds.reduce((sum, p) => sum + p.currentStock, 0);
  const totalCapacity = ponds.reduce((sum, p) => sum + p.capacity, 0);
  const activeAlerts = mockFishFarmAlerts.filter((a) => !a.acknowledged).length;
  const isPremium = user?.role === 'fishfarm-premium';
  const [detail, setDetail] = useState<'ponds' | 'stock' | 'capacity' | 'alerts' | null>(null);

  const tempData = ponds[0].temperatureHistory.map((point, i) => {
    const entry: Record<string, string | number> = { timestamp: point.timestamp.slice(5) };
    ponds.forEach((pond) => {
      entry[pond.name] = pond.temperatureHistory[i]?.value ?? 0;
    });
    return entry;
  });

  const oxygenData = ponds[0].oxygenHistory.map((point, i) => {
    const entry: Record<string, string | number> = { timestamp: point.timestamp.slice(5) };
    ponds.forEach((pond) => {
      entry[pond.name] = pond.oxygenHistory[i]?.value ?? 0;
    });
    return entry;
  });

  return (
    <div className={styles.dashboard}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
        <h1 className={styles.pageTitle}>Monitoreo Piscifactoria</h1>
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <ExportButton label="Exportar" format="PDF" />
          <ExportButton label="Exportar" format="CSV" />
        </div>
      </div>
      <p className={styles.farmName}>{farm.name} - {farm.location}</p>

      <div className={styles.statsGrid}>
        <div onClick={() => setDetail('ponds')} className={styles.clickable}>
          <StatCard title="Estanques" value={ponds.length} variant="default" />
        </div>
        <div onClick={() => setDetail('stock')} className={styles.clickable}>
          <StatCard title="Stock Total" value={formatNumber(totalStock)} variant="success" />
        </div>
        <div onClick={() => setDetail('capacity')} className={styles.clickable}>
          <StatCard title="Capacidad" value={`${Math.round((totalStock / totalCapacity) * 100)}%`} variant="default" />
        </div>
        <div onClick={() => setDetail('alerts')} className={styles.clickable}>
          <StatCard title="Alertas Activas" value={activeAlerts} variant="warning" />
        </div>
      </div>

      <div className={styles.pondsGrid}>
        {ponds.map((pond) => {
          const score = qualityScore(pond);
          return (
            <Card key={pond.id}>
              <div
                className={styles.pondCard}
                onClick={() => navigate(`/app/fishfarm/pond/${pond.id}`)}
              >
                <div className={styles.pondHeader}>
                  <div>
                    <h3 className={styles.pondName}>{pond.name}</h3>
                    <span className={styles.pondSpecies}>{pond.species}</span>
                  </div>
                  <StatusIndicator status={pond.status} />
                </div>

                <div className={styles.pondScore}>
                  <span className={`${styles.scoreValue} ${scoreClass(score)}`}>{score}</span>
                  <span className={styles.scoreLabel}>Calidad</span>
                </div>

                <div className={styles.pondMetrics}>
                  <div className={styles.pondMetric}>
                    <span className={styles.metricLabel}>Temp</span>
                    <span className={styles.metricValue}>{pond.waterQuality.temperature}°C</span>
                  </div>
                  <div className={styles.pondMetric}>
                    <span className={styles.metricLabel}>O₂</span>
                    <span className={styles.metricValue}>{pond.waterQuality.oxygen} mg/L</span>
                  </div>
                  <div className={styles.pondMetric}>
                    <span className={styles.metricLabel}>pH</span>
                    <span className={styles.metricValue}>{pond.waterQuality.ph}</span>
                  </div>
                  <div className={styles.pondMetric}>
                    <span className={styles.metricLabel}>Stock</span>
                    <span className={styles.metricValue}>{formatNumber(pond.currentStock)}</span>
                  </div>
                </div>

                {pond.alerts.length > 0 && (
                  <div className={styles.pondAlerts}>
                    {pond.alerts.map((a) => (
                      <AlertBadge key={a.id} severity={a.severity} label={a.title} />
                    ))}
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <div className={styles.chartsGrid}>
        <ChartCard title="Temperatura" subtitle="°C - ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              {ponds.map((pond, i) => (
                <Line key={pond.id} type="monotone" dataKey={pond.name} stroke={chartColors[i]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Oxigeno Disuelto" subtitle="mg/L - ultimos 30 dias">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={oxygenData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={11} />
              <YAxis stroke="var(--color-text-muted)" fontSize={11} />
              <Tooltip contentStyle={tooltipStyle} />
              {ponds.map((pond, i) => (
                <Area key={pond.id} type="monotone" dataKey={pond.name} stroke={chartColors[i]} fill={chartColors[i]} fillOpacity={0.08} strokeWidth={2} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {isPremium && (() => {
        const latestReport = mockAIReports[0];
        const topRecs = latestReport.recommendations
          .sort((a, b) => {
            const order = { high: 0, medium: 1, low: 2 };
            return order[a.priority] - order[b.priority];
          })
          .slice(0, 2);
        const scoreColor = latestReport.healthScore >= 80
          ? 'var(--color-success)'
          : latestReport.healthScore >= 60
            ? 'var(--color-warning)'
            : 'var(--color-danger)';
        return (
          <Card>
            <div className={styles.premiumBanner} onClick={() => navigate('/app/fishfarm/ai-reports')}>
              <div className={styles.premiumContent}>
                <div className={styles.premiumHeader}>
                  <h3 className={styles.premiumTitle}>Reportes AI Disponibles</h3>
                  <span className={styles.premiumArrow}>&rarr;</span>
                </div>
                <div className={styles.premiumPreview}>
                  <div className={styles.premiumScore}>
                    <div className={styles.miniScoreCircle} style={{ borderColor: scoreColor }}>
                      <span style={{ color: scoreColor }}>{latestReport.healthScore}</span>
                    </div>
                    <span className={styles.miniScoreLabel}>Health Score</span>
                  </div>
                  <div className={styles.premiumRecs}>
                    <span className={styles.premiumRecsTitle}>Recomendaciones prioritarias:</span>
                    {topRecs.map((rec) => (
                      <div key={rec.id} className={styles.premiumRecItem}>
                        <span className={styles.premiumRecDot} />
                        <div>
                          <span className={styles.premiumRecName}>{rec.title}</span>
                          <span className={styles.premiumRecImpact}>{rec.estimatedImpact}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        );
      })()}

      {!isPremium && (
        <Card>
          <div className={styles.upgradeBanner}>
            <div className={styles.upgradeContent}>
              <h3 className={styles.upgradeTitle}>Desbloquea Reportes AI</h3>
              <p className={styles.upgradeDesc}>Actualiza al plan AI para obtener analisis con inteligencia artificial y recomendaciones de optimizacion</p>
              <div className={styles.upgradePreview}>
                <div className={styles.upgradePreviewItem}>Health Score mensual</div>
                <div className={styles.upgradePreviewItem}>Recomendaciones de optimizacion</div>
                <div className={styles.upgradePreviewItem}>Predicciones inteligentes</div>
                <div className={styles.upgradePreviewItem}>Analisis de recursos</div>
              </div>
            </div>
            <span className={styles.upgradeBadge}>Plan AI</span>
          </div>
        </Card>
      )}

      <div className={styles.alertsSection}>
        <h2 className={styles.sectionTitle}>Alertas Recientes</h2>
        <div className={styles.alertsList}>
          {mockFishFarmAlerts.map((alert) => (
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

      {detail && (
        <div className={styles.modalOverlay} onClick={() => setDetail(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            {detail === 'ponds' && (
              <>
                <h3 className={styles.modalTitle}>Estanques</h3>
                <div className={styles.breakdownList}>
                  {ponds.map((p) => (
                    <div key={p.id} className={styles.breakdownRow} onClick={() => { setDetail(null); navigate(`/app/fishfarm/pond/${p.id}`); }}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{p.name}</span>
                        <span className={styles.breakdownMeta}>{p.species} - {formatNumber(p.currentStock)} peces</span>
                      </div>
                      <StatusIndicator status={p.status} />
                    </div>
                  ))}
                </div>
              </>
            )}
            {detail === 'stock' && (
              <>
                <h3 className={styles.modalTitle}>Stock por Estanque</h3>
                <div className={styles.modalTotal}>
                  <span>Total</span>
                  <strong>{formatNumber(totalStock)} peces</strong>
                </div>
                <div className={styles.breakdownList}>
                  {ponds.map((p) => (
                    <div key={p.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{p.name}</span>
                        <span className={styles.breakdownMeta}>{p.species} - Capacidad: {formatNumber(p.capacity)}</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatNumber(p.currentStock)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
            {detail === 'capacity' && (
              <>
                <h3 className={styles.modalTitle}>Ocupacion por Estanque</h3>
                <div className={styles.breakdownList}>
                  {ponds.map((p) => {
                    const pct = Math.round((p.currentStock / p.capacity) * 100);
                    return (
                      <div key={p.id} className={styles.breakdownRow}>
                        <div className={styles.breakdownInfo}>
                          <span className={styles.breakdownName}>{p.name}</span>
                          <span className={styles.breakdownMeta}>{formatNumber(p.currentStock)} / {formatNumber(p.capacity)}</span>
                        </div>
                        <span className={styles.breakdownValue}>{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
            {detail === 'alerts' && (
              <>
                <h3 className={styles.modalTitle}>Alertas Activas</h3>
                <div className={styles.breakdownList}>
                  {mockFishFarmAlerts.filter((a) => !a.acknowledged).map((a) => (
                    <div key={a.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{a.title}</span>
                        <span className={styles.breakdownMeta}>{a.message}</span>
                      </div>
                      <AlertBadge severity={a.severity} />
                    </div>
                  ))}
                  {mockFishFarmAlerts.filter((a) => !a.acknowledged).length === 0 && (
                    <p className={styles.emptyState}>Sin alertas activas</p>
                  )}
                </div>
              </>
            )}
            <div className={styles.modalActions}>
              <Button variant="secondary" onClick={() => setDetail(null)}>Cerrar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
