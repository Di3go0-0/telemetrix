import { useNavigate } from 'react-router';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar,
} from 'recharts';
import { StatCard } from '../../../Components/StatCard';
import { ChartCard } from '../../../Components/ChartCard';
import { DataTable } from '../../../Components/DataTable';
import { ExportButton } from '../../../Components/ExportButton';
import { mockClients, mockRevenueMetrics } from '../../../Data';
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
    header: 'Revenue Anual',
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

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const metrics = mockRevenueMetrics;
  const activeClients = mockClients.filter((c) => c.status === 'active').length;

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
        <StatCard title="MRR" value={formatCurrency(metrics.totalMRR)} change={8.5} variant="default" />
        <StatCard title="ARR" value={formatCurrency(metrics.totalARR)} change={12.3} variant="default" />
        <StatCard title="Clientes Activos" value={activeClients} change={5.0} variant="success" />
        <StatCard title="Tasa de Churn" value={formatPercent(metrics.churnRate)} change={-1.2} variant="danger" />
      </div>

      <div className={styles.chartsGrid}>
        <ChartCard title="Revenue Mensual" subtitle="Ultimos 12 meses">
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

        <ChartCard title="Revenue por Tipo" subtitle="Distribucion actual">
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

        <ChartCard title="Revenue por Plan" subtitle="Normal / AI">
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
    </div>
  );
};
