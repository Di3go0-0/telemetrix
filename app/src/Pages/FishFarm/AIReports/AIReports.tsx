import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import { Card } from '../../../Components/Card';
import { ChartCard } from '../../../Components/ChartCard';
import { ExportButton } from '../../../Components/ExportButton';
import { mockAIReports } from '../../../Data';
import { formatNumber, formatPercent } from '../../../Utils';
import styles from './AIReports.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

const PIE_COLORS = [
  'var(--color-chart-1)', 'var(--color-chart-2)', 'var(--color-chart-3)',
  'var(--color-chart-4)', 'var(--color-chart-5)',
];

const priorityClass = (p: string) => {
  const map: Record<string, string> = { high: styles.prioHigh, medium: styles.prioMedium, low: styles.prioLow };
  return map[p] ?? '';
};

const categoryIcons: Record<string, string> = {
  water: '\u{1F4A7}',
  feeding: '\u{1F37D}',
  stocking: '\u{1F41F}',
  maintenance: '\u{1F527}',
  general: '\u{1F4CB}',
};

const trendArrow = (t: string) => (t === 'up' ? '\u2191' : t === 'down' ? '\u2193' : '\u2194');
const trendClass = (t: string, metric: string) => {
  const goodUp = ['Produccion estimada', 'Eficiencia alimentaria'];
  if (t === 'up') return goodUp.includes(metric) ? styles.trendGood : styles.trendBad;
  if (t === 'down') return goodUp.includes(metric) ? styles.trendBad : styles.trendGood;
  return '';
};

const monthLabels: Record<string, string> = {
  '2026-04': 'Abril 2026',
  '2026-03': 'Marzo 2026',
  '2026-02': 'Febrero 2026',
};

export const AIReports = () => {
  const [selectedMonth, setSelectedMonth] = useState(mockAIReports[0].month);
  const report = mockAIReports.find((r) => r.month === selectedMonth) ?? mockAIReports[0];

  const scoreColor = report.healthScore >= 80
    ? 'var(--color-success)'
    : report.healthScore >= 60
      ? 'var(--color-warning)'
      : 'var(--color-danger)';

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Reportes AI</h1>
          <p className={styles.subtitle}>Analisis inteligente de tu operacion acuicola</p>
          <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-sm)' }}>
            <ExportButton label="Descargar Reporte" format="PDF" />
          </div>
        </div>
        <div className={styles.monthSelector}>
          {mockAIReports.map((r) => (
            <button
              key={r.month}
              className={`${styles.monthBtn} ${selectedMonth === r.month ? styles.monthActive : ''}`}
              onClick={() => setSelectedMonth(r.month)}
            >
              {monthLabels[r.month] ?? r.month}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.scoreSection}>
        <Card>
          <div className={styles.scoreCard}>
            <div className={styles.scoreCircle} style={{ borderColor: scoreColor }}>
              <span className={styles.scoreValue} style={{ color: scoreColor }}>{report.healthScore}</span>
              <span className={styles.scoreLabel}>Health Score</span>
            </div>
            <div className={styles.scoreSummary}>
              <h3 className={styles.summaryTitle}>Resumen del Mes</h3>
              <p className={styles.summaryText}>{report.summary}</p>
              <span className={styles.generatedAt}>
                Generado el {new Date(report.generatedAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
        </Card>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Recomendaciones</h2>
        <div className={styles.recList}>
          {report.recommendations
            .sort((a, b) => {
              const order = { high: 0, medium: 1, low: 2 };
              return order[a.priority] - order[b.priority];
            })
            .map((rec) => (
              <Card key={rec.id}>
                <div className={styles.recItem}>
                  <div className={styles.recHeader}>
                    <span className={styles.recIcon}>{categoryIcons[rec.category] ?? ''}</span>
                    <span className={`${styles.recPriority} ${priorityClass(rec.priority)}`}>
                      {rec.priority === 'high' ? 'Alta' : rec.priority === 'medium' ? 'Media' : 'Baja'}
                    </span>
                    <h4 className={styles.recTitle}>{rec.title}</h4>
                  </div>
                  <p className={styles.recDesc}>{rec.description}</p>
                  <div className={styles.recImpact}>
                    <span className={styles.impactLabel}>Impacto estimado:</span>
                    <span className={styles.impactValue}>{rec.estimatedImpact}</span>
                  </div>
                </div>
              </Card>
            ))}
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Analisis de Recursos</h2>
        <div className={styles.resourceStats}>
          <Card padding="sm">
            <div className={styles.resourceStat}>
              <span className={styles.rsLabel}>Eficiencia Alimentaria</span>
              <span className={styles.rsValue}>{formatPercent(report.resourceAnalysis.feedEfficiency)}</span>
            </div>
          </Card>
          <Card padding="sm">
            <div className={styles.resourceStat}>
              <span className={styles.rsLabel}>Consumo Energia</span>
              <span className={styles.rsValue}>{formatNumber(report.resourceAnalysis.energyUsage)} kWh</span>
            </div>
          </Card>
          <Card padding="sm">
            <div className={styles.resourceStat}>
              <span className={styles.rsLabel}>Consumo Agua</span>
              <span className={styles.rsValue}>{formatNumber(report.resourceAnalysis.waterUsage)} L</span>
            </div>
          </Card>
        </div>

        <div className={styles.chartsGrid}>
          <ChartCard title="Tendencia de Alimento" subtitle="Kg por mes">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={report.resourceAnalysis.feedUsageTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={12} />
                <YAxis stroke="var(--color-text-muted)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="value" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} name="Alimento (Kg)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Tendencia de Energia" subtitle="kWh por mes">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={report.resourceAnalysis.energyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={12} />
                <YAxis stroke="var(--color-text-muted)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="value" fill="var(--color-chart-3)" radius={[4, 4, 0, 0]} name="Energia (kWh)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Desglose de Costos" subtitle="Distribucion mensual">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={report.resourceAnalysis.costBreakdown}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  dataKey="amount"
                  nameKey="category"
                  label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {report.resourceAnalysis.costBreakdown.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Predicciones</h2>
        <div className={styles.predictionsGrid}>
          {report.predictions.map((pred) => (
            <Card key={pred.metric}>
              <div className={styles.predCard}>
                <span className={styles.predMetric}>{pred.metric}</span>
                <div className={styles.predValues}>
                  <span className={styles.predCurrent}>{typeof pred.currentValue === 'number' && pred.currentValue > 100 ? formatNumber(pred.currentValue) : pred.currentValue}</span>
                  <span className={`${styles.predArrow} ${trendClass(pred.trend, pred.metric)}`}>
                    {trendArrow(pred.trend)}
                  </span>
                  <span className={styles.predPredicted}>{typeof pred.predictedValue === 'number' && pred.predictedValue > 100 ? formatNumber(pred.predictedValue) : pred.predictedValue}</span>
                </div>
                <div className={styles.predMeta}>
                  <span className={styles.predConfidence}>Confianza: {pred.confidence}%</span>
                  <span className={styles.predTimeframe}>{pred.timeframe}</span>
                </div>
                <div className={styles.confidenceBar}>
                  <div className={styles.confidenceFill} style={{ width: `${pred.confidence}%` }} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
