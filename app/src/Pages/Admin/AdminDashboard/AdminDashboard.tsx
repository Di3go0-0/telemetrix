import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar,
} from 'recharts';
import { StatCard } from '../../../Components/StatCard';
import { ChartCard } from '../../../Components/ChartCard';
import { DataTable } from '../../../Components/DataTable';
import { ExportButton } from '../../../Components/ExportButton';
import { Button } from '../../../Components/Button';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { AlertBadge } from '../../../Components/AlertBadge';
import { Card } from '../../../Components/Card';
import { mockClients, mockRevenueMetrics, mockTelecomTowers, mockTelecomAlerts, mockFishFarm, mockFishFarmAlerts } from '../../../Data';
import { formatCurrency, formatPercent, formatPlanName } from '../../../Utils';
import type { Client } from '../../../Types';
import styles from './AdminDashboard.module.css';

const COLORS = ['var(--color-chart-1)', 'var(--color-chart-2)', 'var(--color-chart-3)', 'var(--color-chart-4)'];

const tooltipStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const currencyFormatter = (v: any) => formatCurrency(Number(v ?? 0));

const planBadgeClass = (plan: string) => {
  const map: Record<string, string> = {
    normal: styles.planNormal,
    premium: styles.planPremium,
  };
  return map[plan] ?? '';
};

const statusClass = (status: string) => {
  const map: Record<string, string> = {
    active: styles.statusActive,
    churning: styles.statusChurning,
    inactive: styles.statusInactive,
  };
  return map[status] ?? '';
};

const columns = [
  {
    key: 'name' as const,
    header: 'Cliente',
    sortable: true,
  },
  {
    key: 'type' as const,
    header: 'Tipo',
    render: (val: Client['type']) => (
      <span>{val === 'telecom' ? 'Telecom' : 'Piscifactoria'}</span>
    ),
  },
  {
    key: 'plan' as const,
    header: 'Plan',
    render: (val: Client['plan']) => (
      <span className={`${styles.planBadge} ${planBadgeClass(val)}`}>
        {formatPlanName(val)}
      </span>
    ),
  },
  {
    key: 'revenue' as const,
    header: 'Ingresos Anuales',
    sortable: true,
    render: (val: Client['revenue']) => formatCurrency(val),
  },
  {
    key: 'status' as const,
    header: 'Estado',
    render: (val: Client['status']) => {
      const labels: Record<string, string> = { active: 'Activo', churning: 'En riesgo', inactive: 'Inactivo' };
      return (
        <span className={`${styles.statusBadge} ${statusClass(val)}`}>
          {labels[val] ?? val}
        </span>
      );
    },
  },
];

type DetailType = 'mrr' | 'arr' | 'clients' | 'churn' | null;

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const metrics = mockRevenueMetrics;
  const activeClients = mockClients.filter((c) => c.status === 'active').length;
  const [detail, setDetail] = useState<DetailType>(null);

  // Resumen operativo global
  const allAlerts = [...mockTelecomAlerts, ...mockFishFarmAlerts];
  const criticalGlobal = allAlerts.filter((a) => a.severity === 'critical' && !a.acknowledged).length;
  const warningGlobal = allAlerts.filter((a) => a.severity === 'warning' && !a.acknowledged).length;
  const towersOnline = mockTelecomTowers.filter((t) => t.overallStatus === 'online').length;
  const towersTotal = mockTelecomTowers.length;
  const pondsOk = mockFishFarm.ponds.filter((p) => p.status === 'online').length;
  const pondsTotal = mockFishFarm.ponds.length;
  const churningClients = mockClients.filter((c) => c.status === 'churning').length;

  const clientBreakdown = mockClients
    .filter((c) => c.status !== 'inactive')
    .map((c) => ({
      name: c.name,
      type: c.type === 'telecom' ? 'Telecom' : 'Piscifactoria',
      plan: formatPlanName(c.plan),
      monthly: c.subscription.monthlyPrice,
      annual: c.subscription.monthlyPrice * 12,
      status: c.subscription.status,
    }));

  const totalMonthly = clientBreakdown.reduce((s, c) => s + c.monthly, 0);
  const totalAnnual = clientBreakdown.reduce((s, c) => s + c.annual, 0);

  return (
    <div className={styles.dashboard}>
      <div className={styles.titleRow}>
        <h1 className={styles.pageTitle}>Panel de Administracion</h1>
        <div className={styles.exportRow}>
          <ExportButton label="Exportar" format="PDF" />
          <ExportButton label="Exportar" format="CSV" />
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div onClick={() => setDetail('mrr')} className={styles.clickable}>
          <StatCard title="MRR" value={formatCurrency(metrics.totalMRR)} change={8.5} variant="default" />
        </div>
        <div onClick={() => setDetail('arr')} className={styles.clickable}>
          <StatCard title="ARR" value={formatCurrency(metrics.totalARR)} change={12.3} variant="default" />
        </div>
        <div onClick={() => setDetail('clients')} className={styles.clickable}>
          <StatCard title="Clientes Activos" value={activeClients} change={5.0} variant="success" />
        </div>
        <div onClick={() => setDetail('churn')} className={styles.clickable}>
          <StatCard title="Tasa de Churn" value={formatPercent(metrics.churnRate)} change={-1.2} variant="danger" />
        </div>
      </div>

      <div className={styles.operationalGrid}>
        <Card>
          <h3 className={styles.opTitle}>Estado de Infraestructura</h3>
          <div className={styles.opList}>
            <div className={styles.opRow}>
              <span className={styles.opLabel}>Torres Telecom</span>
              <span className={styles.opValue}>
                <StatusIndicator status={towersOnline === towersTotal ? 'online' : 'degraded'} label={`${towersOnline}/${towersTotal} en linea`} />
              </span>
            </div>
            <div className={styles.opRow}>
              <span className={styles.opLabel}>Estanques Piscifactoria</span>
              <span className={styles.opValue}>
                <StatusIndicator status={pondsOk === pondsTotal ? 'online' : 'degraded'} label={`${pondsOk}/${pondsTotal} en linea`} />
              </span>
            </div>
            <div className={styles.opRow}>
              <span className={styles.opLabel}>Clientes en Riesgo</span>
              <span className={`${styles.opValue} ${churningClients > 0 ? styles.opWarn : ''}`}>{churningClients}</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className={styles.opTitle}>Alertas Globales</h3>
          <div className={styles.opList}>
            <div className={styles.opRow}>
              <AlertBadge severity="critical" />
              <span className={styles.opValue}>{criticalGlobal} sin atender</span>
            </div>
            <div className={styles.opRow}>
              <AlertBadge severity="warning" />
              <span className={styles.opValue}>{warningGlobal} sin atender</span>
            </div>
            <div className={styles.opRow}>
              <span className={styles.opLabel}>Total alertas</span>
              <span className={styles.opValue}>{allAlerts.length}</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className={styles.opTitle}>Clientes por Estado</h3>
          <div className={styles.opList}>
            <div className={styles.opRow}>
              <span className={`${styles.statusBadge} ${styles.statusActive}`}>Activos</span>
              <span className={styles.opValue}>{mockClients.filter((c) => c.status === 'active').length}</span>
            </div>
            <div className={styles.opRow}>
              <span className={`${styles.statusBadge} ${styles.statusChurning}`}>En riesgo</span>
              <span className={styles.opValue}>{mockClients.filter((c) => c.status === 'churning').length}</span>
            </div>
            <div className={styles.opRow}>
              <span className={`${styles.statusBadge} ${styles.statusInactive}`}>Inactivos</span>
              <span className={styles.opValue}>{mockClients.filter((c) => c.status === 'inactive').length}</span>
            </div>
          </div>
        </Card>
      </div>

      <div className={styles.chartsGrid}>
        <ChartCard title="Ingresos Mensuales" subtitle="Ultimos 12 meses">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={metrics.revenueHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="timestamp" stroke="var(--color-text-muted)" fontSize={12} />
              <YAxis stroke="var(--color-text-muted)" fontSize={12} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: 'var(--color-text-primary)' }} formatter={currencyFormatter} />
              <Line type="monotone" dataKey="value" stroke="var(--color-chart-1)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Ingresos por Tipo" subtitle="Distribucion actual">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={metrics.revenueByType}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="amount"
                nameKey="type"
                label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {metrics.revenueByType.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={currencyFormatter} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Ingresos por Plan" subtitle="Normal / AI">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics.revenueByPlan}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="plan" stroke="var(--color-text-muted)" fontSize={12} />
              <YAxis stroke="var(--color-text-muted)" fontSize={12} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <Tooltip contentStyle={tooltipStyle} formatter={currencyFormatter} />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {metrics.revenueByPlan.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className={styles.tableSection}>
        <h2 className={styles.sectionTitle}>Clientes</h2>
        <DataTable
          data={mockClients}
          columns={columns}
          onRowClick={(client: Client) => navigate(`/app/admin/clients/${client.id}`)}
        />
      </div>

      {detail && (
        <div className={styles.modalOverlay} onClick={() => setDetail(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

            {detail === 'mrr' && (
              <>
                <h3 className={styles.modalTitle}>MRR - Ingreso Mensual Recurrente</h3>
                <p className={styles.modalSubtitle}>Desglose por cliente activo</p>
                <div className={styles.modalTotal}>
                  <span>Total MRR</span>
                  <strong>{formatCurrency(totalMonthly)}</strong>
                </div>
                <div className={styles.breakdownList}>
                  {clientBreakdown.map((c) => (
                    <div key={c.name} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{c.name}</span>
                        <span className={styles.breakdownMeta}>{c.type} - {c.plan}</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(c.monthly)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail === 'arr' && (
              <>
                <h3 className={styles.modalTitle}>ARR - Ingreso Anual Recurrente</h3>
                <p className={styles.modalSubtitle}>Proyeccion anual por cliente activo</p>
                <div className={styles.modalTotal}>
                  <span>Total ARR</span>
                  <strong>{formatCurrency(totalAnnual)}</strong>
                </div>
                <div className={styles.breakdownList}>
                  {clientBreakdown.map((c) => (
                    <div key={c.name} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{c.name}</span>
                        <span className={styles.breakdownMeta}>{c.type} - {c.plan}</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(c.annual)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail === 'clients' && (
              <>
                <h3 className={styles.modalTitle}>Clientes Activos</h3>
                <p className={styles.modalSubtitle}>{activeClients} clientes con suscripcion activa</p>
                <div className={styles.breakdownList}>
                  {mockClients.map((c) => (
                    <div key={c.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{c.name}</span>
                        <span className={styles.breakdownMeta}>{c.type === 'telecom' ? 'Telecom' : 'Piscifactoria'} - {formatPlanName(c.plan)}</span>
                      </div>
                      <span className={`${styles.statusBadge} ${statusClass(c.status)}`}>
                        {c.status === 'active' ? 'Activo' : c.status === 'churning' ? 'En riesgo' : 'Inactivo'}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail === 'churn' && (
              <>
                <h3 className={styles.modalTitle}>Tasa de Churn</h3>
                <p className={styles.modalSubtitle}>Clientes en riesgo o que han cancelado</p>
                <div className={styles.modalTotal}>
                  <span>Churn Rate</span>
                  <strong>{formatPercent(metrics.churnRate)}</strong>
                </div>
                <div className={styles.breakdownList}>
                  {mockClients.filter((c) => c.status === 'churning' || c.status === 'inactive').map((c) => (
                    <div key={c.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{c.name}</span>
                        <span className={styles.breakdownMeta}>{formatCurrency(c.subscription.monthlyPrice)}/mes - {formatPlanName(c.plan)}</span>
                      </div>
                      <span className={`${styles.statusBadge} ${statusClass(c.status)}`}>
                        {c.status === 'churning' ? 'En riesgo' : 'Inactivo'}
                      </span>
                    </div>
                  ))}
                  {mockClients.filter((c) => c.status === 'churning' || c.status === 'inactive').length === 0 && (
                    <p className={styles.emptyState}>Sin clientes en riesgo</p>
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
