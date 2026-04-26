import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { StatCard } from '../../Components/StatCard';
import { ChartCard } from '../../Components/ChartCard';
import { ExportButton } from '../../Components/ExportButton';
import { Button } from '../../Components/Button';
import { useAuth } from '../../Contexts/Auth';
import { mockROIMetrics, mockROIByClient } from '../../Data';
import { formatCurrency, formatPercent, formatNumber } from '../../Utils';
import styles from './ROIReports.module.css';

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const currencyFormatter = (v: any) => formatCurrency(Number(v ?? 0));

type DetailType = 'incidents' | 'savings' | 'uptime' | 'maintenance' | null;
type AdminFilter = 'all' | 'telecom' | 'fishfarm' | string; // string = clientId

export const ROIReports = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [detail, setDetail] = useState<DetailType>(null);
  const [adminFilter, setAdminFilter] = useState<AdminFilter>('all');

  // Determinar filtro de tipo segun rol o seleccion de admin
  const resolveTypeFilter = (): 'telecom' | 'fishfarm' | null => {
    if (isAdmin) {
      if (adminFilter === 'telecom') return 'telecom';
      if (adminFilter === 'fishfarm') return 'fishfarm';
      // Si es un clientId, buscar su tipo
      const clientMatch = mockROIByClient.find((c) => c.clientId === adminFilter);
      if (clientMatch) return clientMatch.type;
      return null; // 'all'
    }
    if (user?.role === 'telecom') return 'telecom';
    if (user?.role === 'fishfarm-normal' || user?.role === 'fishfarm-premium') return 'fishfarm';
    return null;
  };

  const typeFilter = resolveTypeFilter();
  const isClientFilter = isAdmin && adminFilter !== 'all' && adminFilter !== 'telecom' && adminFilter !== 'fishfarm';
  const selectedClient = isClientFilter ? mockROIByClient.find((c) => c.clientId === adminFilter) : null;

  // Filtrar incidentes
  const incidents = isClientFilter
    ? mockROIMetrics.incidents.filter((i) => i.type === selectedClient?.type).slice(0, selectedClient?.incidentsAvoided ?? 0)
    : typeFilter
      ? mockROIMetrics.incidents.filter((i) => i.type === typeFilter)
      : mockROIMetrics.incidents;

  const incidentsAvoided = isClientFilter
    ? (selectedClient?.incidentsAvoided ?? 0)
    : typeFilter
      ? Math.round(mockROIMetrics.incidentsAvoided * (incidents.length / mockROIMetrics.incidents.length))
      : mockROIMetrics.incidentsAvoided;

  const estimatedSavings = isClientFilter
    ? (selectedClient?.estimatedSavings ?? 0)
    : incidents.reduce((s, i) => s + i.estimatedSaving, 0);

  const telecomIncidents = incidents.filter((i) => i.type === 'telecom');
  const fishfarmIncidents = incidents.filter((i) => i.type === 'fishfarm');

  // ROI por cliente filtrado por sector (para la tabla admin)
  const filteredClientROI = adminFilter === 'telecom'
    ? mockROIByClient.filter((c) => c.type === 'telecom')
    : adminFilter === 'fishfarm'
      ? mockROIByClient.filter((c) => c.type === 'fishfarm')
      : mockROIByClient;

  // Escalar historial de ahorro segun proporcion del filtro
  const totalGlobalSavings = mockROIMetrics.incidents.reduce((s, i) => s + i.estimatedSaving, 0);
  const savingsRatio = totalGlobalSavings > 0 ? estimatedSavings / totalGlobalSavings : 1;
  const filteredSavingsHistory = mockROIMetrics.savingsHistory.map((point) => ({
    ...point,
    value: Math.round(point.value * savingsRatio),
  }));

  const roi = {
    ...mockROIMetrics,
    incidents,
    incidentsAvoided,
    estimatedSavings,
    savingsHistory: filteredSavingsHistory,
  };

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Retorno de Inversion (ROI)</h1>
          <p className={styles.subtitle}>
            {isClientFilter && selectedClient
              ? `ROI de ${selectedClient.clientName}`
              : 'Valor generado por la plataforma de monitoreo'}
          </p>
        </div>
        <ExportButton label="Exportar Reporte" format="PDF" />
      </div>

      {isAdmin && (
        <div className={styles.adminFilters}>
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Vista:</span>
            <div className={styles.filterRow}>
              {([['all', 'General'], ['telecom', 'Telecom'], ['fishfarm', 'Piscifactoria']] as const).map(([key, label]) => (
                <button
                  key={key}
                  className={`${styles.filterBtn} ${adminFilter === key ? styles.filterActive : ''}`}
                  onClick={() => setAdminFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Cliente:</span>
            <select
              className={styles.filterSelect}
              value={isClientFilter ? adminFilter : ''}
              onChange={(e) => setAdminFilter(e.target.value || 'all')}
            >
              <option value="">Todos los clientes</option>
              {mockROIByClient.map((c) => (
                <option key={c.clientId} value={c.clientId}>
                  {c.clientName} ({c.type === 'telecom' ? 'Telecom' : 'Piscifactoria'})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className={styles.statsGrid}>
        <div onClick={() => setDetail('incidents')} className={styles.clickable}>
          <StatCard title="Incidentes Evitados" value={formatNumber(roi.incidentsAvoided)} change={15.0} variant="success" />
        </div>
        <div onClick={() => setDetail('savings')} className={styles.clickable}>
          <StatCard title="Ahorro Estimado" value={formatCurrency(roi.estimatedSavings)} change={22.3} variant="success" />
        </div>
        <div onClick={() => setDetail('uptime')} className={styles.clickable}>
          <StatCard title="Mejora de Uptime" value={formatPercent(roi.uptimeImprovement)} change={3.1} variant="default" />
        </div>
        <div onClick={() => setDetail('maintenance')} className={styles.clickable}>
          <StatCard title="Reduccion Costos Mtto." value={formatPercent(roi.maintenanceCostReduction)} change={8.5} variant="default" />
        </div>
      </div>

      <ChartCard title="Ahorro Acumulado por Mes" subtitle="COP - ultimos 6 meses">
        <ResponsiveContainer key={adminFilter} width="100%" height="100%">
          <LineChart data={roi.savingsHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={12} />
            <YAxis stroke="var(--color-text-muted)" fontSize={12} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
            <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: 'var(--color-text-primary)' }} formatter={currencyFormatter} />
            <Line type="monotone" dataKey="value" stroke="var(--color-success)" strokeWidth={2} dot={{ r: 4, fill: 'var(--color-success)' }} name="Ahorro" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {isAdmin && !isClientFilter && (
        <div className={styles.tableSection}>
          <h2 className={styles.sectionTitle}>ROI por Cliente</h2>
          <div className={styles.incidentList}>
            {filteredClientROI
              .sort((a, b) => b.estimatedSavings - a.estimatedSavings)
              .map((c) => (
                <div
                  key={c.clientId}
                  className={`${styles.incidentRow} ${styles.clickable}`}
                  onClick={() => setAdminFilter(c.clientId)}
                >
                  <div className={styles.incidentInfo}>
                    <span className={styles.incidentDesc}>{c.clientName}</span>
                    <div className={styles.incidentMeta}>
                      <span>{c.incidentsAvoided} incidentes evitados</span>
                      {' · '}
                      <span className={`${styles.typeBadge} ${c.type === 'telecom' ? styles.typeTelecom : styles.typeFishfarm}`}>
                        {c.type === 'telecom' ? 'Telecom' : 'Piscifactoria'}
                      </span>
                    </div>
                  </div>
                  <span className={styles.incidentSaving}>{formatCurrency(c.estimatedSavings)}</span>
                </div>
              ))}
          </div>
        </div>
      )}

      <div className={styles.tableSection}>
        <h2 className={styles.sectionTitle}>Incidentes Prevenidos</h2>
        <div className={styles.incidentList}>
          {roi.incidents.map((inc) => (
            <div key={inc.id} className={styles.incidentRow}>
              <div className={styles.incidentInfo}>
                <span className={styles.incidentDesc}>{inc.description}</span>
                <div className={styles.incidentMeta}>
                  <span>{new Date(inc.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                  {' · '}
                  <span className={`${styles.typeBadge} ${inc.type === 'telecom' ? styles.typeTelecom : styles.typeFishfarm}`}>
                    {inc.type === 'telecom' ? 'Telecom' : 'Piscifactoria'}
                  </span>
                </div>
              </div>
              <span className={styles.incidentSaving}>+{formatCurrency(inc.estimatedSaving)}</span>
            </div>
          ))}
        </div>
      </div>

      {detail && (
        <div className={styles.modalOverlay} onClick={() => setDetail(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

            {detail === 'incidents' && (
              <>
                <h3 className={styles.modalTitle}>Incidentes Evitados</h3>
                <p className={styles.modalSubtitle}>Fallos prevenidos gracias al monitoreo continuo</p>
                <div className={styles.modalTotal}>
                  <span>Total incidentes</span>
                  <strong>{roi.incidentsAvoided}</strong>
                </div>
                {!typeFilter && (
                  <div className={styles.modalSplit}>
                    <div className={styles.modalSplitItem}>
                      <span className={`${styles.typeBadge} ${styles.typeTelecom}`}>Telecom</span>
                      <span className={styles.modalSplitValue}>{telecomIncidents.length}</span>
                    </div>
                    <div className={styles.modalSplitItem}>
                      <span className={`${styles.typeBadge} ${styles.typeFishfarm}`}>Piscifactoria</span>
                      <span className={styles.modalSplitValue}>{fishfarmIncidents.length}</span>
                    </div>
                  </div>
                )}
                <div className={styles.breakdownList}>
                  {roi.incidents.slice(0, 5).map((inc) => (
                    <div key={inc.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{inc.description}</span>
                        <span className={styles.breakdownMeta}>
                          {new Date(inc.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                          {' · '}
                          {inc.type === 'telecom' ? 'Telecom' : 'Piscifactoria'}
                        </span>
                      </div>
                      <span className={styles.breakdownValue}>+{formatCurrency(inc.estimatedSaving)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail === 'savings' && (
              <>
                <h3 className={styles.modalTitle}>Ahorro Estimado</h3>
                <p className={styles.modalSubtitle}>Dinero ahorrado al evitar fallos criticos</p>
                <div className={styles.modalTotal}>
                  <span>Ahorro total</span>
                  <strong>{formatCurrency(roi.estimatedSavings)}</strong>
                </div>
                <h4 className={styles.modalSection}>Ahorro por mes</h4>
                <div className={styles.breakdownList}>
                  {roi.savingsHistory.map((point) => (
                    <div key={point.timestamp} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{point.timestamp}</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(point.value)}</span>
                    </div>
                  ))}
                </div>
                <h4 className={styles.modalSection}>Top incidentes por ahorro</h4>
                <div className={styles.breakdownList}>
                  {[...roi.incidents].sort((a, b) => b.estimatedSaving - a.estimatedSaving).slice(0, 3).map((inc) => (
                    <div key={inc.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{inc.description}</span>
                        <span className={styles.breakdownMeta}>{new Date(inc.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <span className={styles.breakdownValue} style={{ color: 'var(--color-success)' }}>+{formatCurrency(inc.estimatedSaving)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail === 'uptime' && (
              <>
                <h3 className={styles.modalTitle}>Mejora de Uptime</h3>
                <p className={styles.modalSubtitle}>Disponibilidad del servicio antes y despues de Telemetrix</p>
                <div className={styles.modalComparison}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Antes</span>
                    <span className={styles.comparisonValue} style={{ color: 'var(--color-warning)' }}>{formatPercent(roi.uptimeDetail.before)}</span>
                  </div>
                  <span className={styles.comparisonArrow}>→</span>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Despues</span>
                    <span className={styles.comparisonValue} style={{ color: 'var(--color-success)' }}>{formatPercent(roi.uptimeDetail.after)}</span>
                  </div>
                </div>
                <h4 className={styles.modalSection}>Evolucion mensual</h4>
                <div className={styles.breakdownList}>
                  {roi.uptimeDetail.monthlyHistory.map((m) => (
                    <div key={m.month} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{m.month}</span>
                      </div>
                      <div className={styles.uptimeBarWrap}>
                        <div className={styles.uptimeBar} style={{ width: `${m.uptime}%` }} />
                        <span className={styles.breakdownValue}>{formatPercent(m.uptime)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail === 'maintenance' && (
              <>
                <h3 className={styles.modalTitle}>Reduccion de Costos de Mantenimiento</h3>
                <p className={styles.modalSubtitle}>Comparacion de costos mensuales antes y despues</p>
                <div className={styles.modalComparison}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Antes</span>
                    <span className={styles.comparisonValue} style={{ color: 'var(--color-warning)' }}>{formatCurrency(roi.maintenanceDetail.previousCostMonthly)}/mes</span>
                  </div>
                  <span className={styles.comparisonArrow}>→</span>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Ahora</span>
                    <span className={styles.comparisonValue} style={{ color: 'var(--color-success)' }}>{formatCurrency(roi.maintenanceDetail.currentCostMonthly)}/mes</span>
                  </div>
                </div>
                <h4 className={styles.modalSection}>Desglose por categoria</h4>
                <div className={styles.breakdownList}>
                  {roi.maintenanceDetail.breakdown.map((item) => {
                    const diff = item.previousCost - item.currentCost;
                    const isReduction = diff > 0;
                    return (
                      <div key={item.category} className={styles.breakdownRow}>
                        <div className={styles.breakdownInfo}>
                          <span className={styles.breakdownName}>{item.category}</span>
                          <span className={styles.breakdownMeta}>
                            {formatCurrency(item.previousCost)} → {formatCurrency(item.currentCost)}
                          </span>
                        </div>
                        <span className={styles.breakdownValue} style={{ color: isReduction ? 'var(--color-success)' : 'var(--color-warning)' }}>
                          {isReduction ? '-' : '+'}{formatCurrency(Math.abs(diff))}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <p className={styles.modalNote}>
                  * El costo de mantenimiento preventivo aumento porque ahora se realiza de forma programada, reduciendo las reparaciones de emergencia.
                </p>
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
