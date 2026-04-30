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
import { mockClients, mockTelecomTowers, mockTelecomAlerts, mockFishFarm, mockFishFarmAlerts, mockSensorHealth, mockInvoices, mockMaintenanceRecords, PRICING, calculateInstallationMonthly } from '../../../Data';
import { formatCurrency, formatPercent, formatTierName } from '../../../Utils';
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

const hasAddons = (c: Client) => c.aiAddon || c.maintenanceAddon || c.storageAddon || c.platformSupportAddon;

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
    key: 'id' as const,
    header: 'Plan',
    render: (_val: string, row: Client) => {
      return (
        <span className={`${styles.planBadge} ${hasAddons(row) ? styles.planPremium : styles.planNormal}`}>
          {formatTierName(row.aiAddon, row.maintenanceAddon, row.storageAddon, row.platformSupportAddon)}
        </span>
      );
    },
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

type DetailType = 'mrr' | 'arr' | 'clients' | 'churn' | 'critical-alerts' | 'infrastructure' | 'alerts-global' | 'clients-status' | 'sensor-health' | 'billing' | null;
type SectorFilter = 'all' | 'telecom' | 'fishfarm';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const [detail, setDetail] = useState<DetailType>(null);
  const [sector, setSector] = useState<SectorFilter>('all');

  const filteredClients = sector === 'all'
    ? mockClients
    : mockClients.filter((c) => c.type === sector);

  const activeClients = filteredClients.filter((c) => c.status === 'active').length;
  const churningClients = filteredClients.filter((c) => c.status === 'churning').length;

  const filteredActiveClients = filteredClients.filter((c) => c.status !== 'inactive');
  const totalMRR = filteredActiveClients.reduce((s, c) => s + c.subscription.monthlyPrice, 0);
  const totalARR = totalMRR * 12;
  const totalHistoric = filteredClients.length;
  const inactiveCount = filteredClients.filter((c) => c.status === 'inactive').length;
  const churnRate = totalHistoric > 0 ? Math.round((inactiveCount / totalHistoric) * 1000) / 10 : 0;

  // Alertas filtradas por sector
  const allAlerts = sector === 'telecom'
    ? mockTelecomAlerts
    : sector === 'fishfarm'
      ? mockFishFarmAlerts
      : [...mockTelecomAlerts, ...mockFishFarmAlerts];
  const criticalGlobal = allAlerts.filter((a) => a.severity === 'critical' && !a.acknowledged).length;
  const warningGlobal = allAlerts.filter((a) => a.severity === 'warning' && !a.acknowledged).length;

  const towersOnline = mockTelecomTowers.filter((t) => t.overallStatus === 'online').length;
  const towersTotal = mockTelecomTowers.length;
  const pondsOk = mockFishFarm.ponds.filter((p) => p.status === 'online').length;
  const pondsTotal = mockFishFarm.ponds.length;

  const clientBreakdown = filteredActiveClients.map((c) => ({
    name: c.name,
    type: c.type === 'telecom' ? 'Telecom' : 'Piscifactoria',
    plan: formatTierName(c.aiAddon, c.maintenanceAddon, c.storageAddon, c.platformSupportAddon),
    monthly: c.subscription.monthlyPrice,
    annual: c.subscription.monthlyPrice * 12,
    status: c.subscription.status,
  }));

  const totalMonthly = clientBreakdown.reduce((s, c) => s + c.monthly, 0);
  const totalAnnual = clientBreakdown.reduce((s, c) => s + c.annual, 0);

  // Revenue por componente
  const platformMRR = filteredActiveClients.length * PRICING.platformMonthly;
  const aiClients = filteredActiveClients.filter((c) => c.aiAddon);
  const maintenanceClients = filteredActiveClients.filter((c) => c.maintenanceAddon);
  const supportClients = filteredActiveClients.filter((c) => c.platformSupportAddon);
  const storageClients = filteredActiveClients.filter((c) => c.storageAddon);
  const aiMRR = aiClients.length * PRICING.aiMonthly;
  const maintenanceMRR = maintenanceClients.length * PRICING.maintenanceMonthly;
  const supportMRR = supportClients.length * PRICING.platformSupportMonthly;
  const storageMRR = storageClients.reduce((s, c) => s + (PRICING.storagePerInfra * c.infraCount), 0);

  // Instalación (clientes año 1)
  const firstYearClients = filteredActiveClients.filter((c) => {
    const months = Math.floor((Date.now() - new Date(c.subscription.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30));
    return months < 12;
  });
  const installMRR = firstYearClients.reduce((s, c) => s + calculateInstallationMonthly(c.installations, c.withDevices), 0);

  // Costos mtto (solo Mantenimiento tiene costos operativos)
  const mttoCosts = mockMaintenanceRecords
    .filter((r) => r.date >= '2026-04-01')
    .filter((r) => sector === 'all' || mockClients.find((c) => c.name === r.clientName)?.type === sector)
    .reduce((s, r) => s + r.partsReplaced.reduce((ps, p) => ps + p.cost, 0) + r.laborCost, 0);

  const brutoMRR = totalMRR + installMRR;
  const netoMRR = brutoMRR - mttoCosts;

  // Charts - calculados dinámicamente desde clientes filtrados
  const telecomClientsFiltered = filteredActiveClients.filter((c) => c.type === 'telecom');
  const fishfarmClientsFiltered = filteredActiveClients.filter((c) => c.type === 'fishfarm');
  const telecomRevenue = telecomClientsFiltered.reduce((s, c) => s + c.subscription.monthlyPrice, 0);
  const fishfarmRevenue = fishfarmClientsFiltered.reduce((s, c) => s + c.subscription.monthlyPrice, 0);
  const revenueByType = [
    { type: 'Telecomunicaciones', amount: telecomRevenue },
    { type: 'Piscifactorias', amount: fishfarmRevenue },
  ].filter((r) => r.amount > 0);

  // Historial: simular crecimiento proporcional al MRR actual
  const revenueVariations = [0.30, 0.38, 0.45, 0.52, 0.48, 0.55, 0.63, 0.58, 0.72, 0.68, 0.85, 1.0];
  const revenueHistory = revenueVariations.map((factor, i) => {
    const d = new Date('2025-05-01');
    d.setMonth(d.getMonth() + i);
    return { timestamp: d.toISOString().slice(0, 7), value: Math.round(totalMRR * factor) };
  });

  const revenueByPlan = [
    { plan: 'Plataforma', amount: platformMRR },
    { plan: 'AI', amount: aiMRR },
    { plan: 'Mantenimiento', amount: maintenanceMRR },
    { plan: 'Almacenamiento', amount: storageMRR },
    { plan: 'Soporte', amount: supportMRR },
  ].filter((p) => p.amount > 0);

  // Invoices
  const pendingInvoices = mockInvoices.filter((inv) => inv.status === 'pending' || inv.status === 'open');
  const overdueInvoices = mockInvoices.filter((inv) => inv.status === 'overdue');

  return (
    <div className={styles.dashboard}>
      <div className={styles.titleRow}>
        <h1 className={styles.pageTitle}>Panel de Administracion</h1>
        <div className={styles.exportRow}>
          <ExportButton label="Exportar" format="PDF" />
          <ExportButton label="Exportar" format="CSV" />
        </div>
      </div>

      <div className={styles.filterRow}>
        {([['all', 'Todos'], ['telecom', 'Telecom'], ['fishfarm', 'Piscifactoria']] as const).map(([key, label]) => (
          <button
            key={key}
            className={`${styles.filterBtn} ${sector === key ? styles.filterActive : ''}`}
            onClick={() => setSector(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.statsGrid}>
        <div onClick={() => setDetail('mrr')} className={styles.clickable}>
          <StatCard title="MRR" value={formatCurrency(totalMRR)} change={8.5} variant="default" />
        </div>
        <div onClick={() => setDetail('arr')} className={styles.clickable}>
          <StatCard title="ARR" value={formatCurrency(totalARR)} change={12.3} variant="default" />
        </div>
        <div onClick={() => setDetail('clients')} className={styles.clickable}>
          <StatCard title="Clientes Activos" value={activeClients} change={5.0} variant="success" />
        </div>
        <div onClick={() => setDetail('churn')} className={styles.clickable}>
          <StatCard title="Tasa de Churn" value={formatPercent(churnRate)} change={-1.2} variant="danger" />
        </div>
      </div>

      {/* CHARTS — primero, lo más visual */}
      <div className={styles.chartsGrid}>
        <ChartCard title="Ingresos Mensuales" subtitle="Ultimos 12 meses">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueHistory}>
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
                data={revenueByType}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="amount"
                nameKey="type"
                label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {revenueByType.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={currencyFormatter} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Ingresos por Sector" subtitle="Telecom vs Piscifactoria">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByType}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="type" stroke="var(--color-text-muted)" fontSize={11} />
              <YAxis stroke="var(--color-text-muted)" fontSize={12} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
              <Tooltip contentStyle={tooltipStyle} formatter={currencyFormatter} />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {revenueByType.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* REVENUE — charts visuales */}
      <div className={styles.revenueGrid}>
        <div onClick={() => setDetail('billing')} className={styles.clickable}>
          <ChartCard title="Ingresos por Plan" subtitle="Distribucion MRR actual">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueByPlan}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  dataKey="amount"
                  nameKey="plan"
                  label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {revenueByPlan.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={currencyFormatter} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div onClick={() => setDetail('billing')} className={styles.clickable}>
          <ChartCard title="Rentabilidad Mensual" subtitle={`Ingresos mensuales vs costos equipos · Margen: ${brutoMRR > 0 ? Math.round((netoMRR / brutoMRR) * 100) : 0}%`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: `Plataforma (${filteredActiveClients.length})`, bruto: platformMRR, costos: 0 },
                { name: `AI (${aiClients.length})`, bruto: aiMRR, costos: 0 },
                { name: `Mtto. (${maintenanceClients.length})`, bruto: maintenanceMRR, costos: mttoCosts },
                { name: `Almac. (${storageClients.length})`, bruto: storageMRR, costos: 0 },
                { name: `Soporte (${supportClients.length})`, bruto: supportMRR, costos: 0 },
                { name: `Cuotas inst. (${firstYearClients.length})`, bruto: installMRR, costos: 0 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-text-muted)" fontSize={11} />
                <YAxis stroke="var(--color-text-muted)" fontSize={11} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                <Tooltip contentStyle={tooltipStyle} formatter={currencyFormatter} />
                <Bar dataKey="bruto" name="Ingreso" fill="var(--color-success)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="costos" name="Costos" fill="var(--color-danger)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div onClick={() => navigate('/app/maintenance-log')} className={styles.clickable}>
          <ChartCard title="Facturacion" subtitle="Estado de cobros">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Cobrado', amount: mockInvoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.subtotal, 0) },
                    { name: 'Pendiente', amount: pendingInvoices.reduce((s, i) => s + i.subtotal, 0) },
                    { name: 'Vencido', amount: overdueInvoices.reduce((s, i) => s + i.subtotal, 0) },
                  ].filter((d) => d.amount > 0)}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={45}
                  dataKey="amount"
                  nameKey="name"
                  label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  <Cell fill="var(--color-success)" />
                  <Cell fill="var(--color-warning)" />
                  <Cell fill="var(--color-danger)" />
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={currencyFormatter} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      {/* OPERACIONAL */}
      <div className={styles.operationalGrid}>
        <div onClick={() => setDetail('infrastructure')} className={styles.clickable}>
          <Card>
            <h3 className={styles.opTitle}>Infraestructura</h3>
            <div className={styles.opList}>
              {sector !== 'fishfarm' && (
                <div className={styles.opRow}>
                  <span className={styles.opLabel}>Torres</span>
                  <StatusIndicator status={towersOnline === towersTotal ? 'online' : 'degraded'} label={`${towersOnline}/${towersTotal}`} />
                </div>
              )}
              {sector !== 'telecom' && (
                <div className={styles.opRow}>
                  <span className={styles.opLabel}>Estanques</span>
                  <StatusIndicator status={pondsOk === pondsTotal ? 'online' : 'degraded'} label={`${pondsOk}/${pondsTotal}`} />
                </div>
              )}
              <div className={styles.opRow}>
                <span className={styles.opLabel}>En riesgo</span>
                <span className={`${styles.opValue} ${churningClients > 0 ? styles.opWarn : ''}`}>{churningClients}</span>
              </div>
            </div>
          </Card>
        </div>
        <div onClick={() => setDetail('alerts-global')} className={styles.clickable}>
          <Card>
            <h3 className={styles.opTitle}>Alertas</h3>
            <div className={styles.opList}>
              <div className={styles.opRow}><AlertBadge severity="critical" /><span className={styles.opValue}>{criticalGlobal}</span></div>
              <div className={styles.opRow}><AlertBadge severity="warning" /><span className={styles.opValue}>{warningGlobal}</span></div>
              <div className={styles.opRow}><span className={styles.opLabel}>Total</span><span className={styles.opValue}>{allAlerts.length}</span></div>
            </div>
          </Card>
        </div>
        <div onClick={() => setDetail('clients-status')} className={styles.clickable}>
          <Card>
            <h3 className={styles.opTitle}>Clientes</h3>
            <div className={styles.opList}>
              <div className={styles.opRow}><span className={`${styles.statusBadge} ${styles.statusActive}`}>Activos</span><span className={styles.opValue}>{filteredClients.filter((c) => c.status === 'active').length}</span></div>
              <div className={styles.opRow}><span className={`${styles.statusBadge} ${styles.statusChurning}`}>En riesgo</span><span className={styles.opValue}>{filteredClients.filter((c) => c.status === 'churning').length}</span></div>
              <div className={styles.opRow}><span className={`${styles.statusBadge} ${styles.statusInactive}`}>Inactivos</span><span className={styles.opValue}>{filteredClients.filter((c) => c.status === 'inactive').length}</span></div>
            </div>
          </Card>
        </div>
        <div onClick={() => setDetail('sensor-health')} className={styles.clickable}>
          <Card>
            <h3 className={styles.opTitle}>Sensores</h3>
            <div className={styles.opList}>
              <div className={styles.opRow}><span className={styles.opLabel}>Activos</span><StatusIndicator status={mockSensorHealth.activeSensors === mockSensorHealth.totalSensors ? 'online' : 'degraded'} label={`${mockSensorHealth.activeSensors}/${mockSensorHealth.totalSensors}`} /></div>
              <div className={styles.opRow}><span className={styles.opLabel}>Bateria baja</span><span className={`${styles.opValue} ${mockSensorHealth.lowBattery > 0 ? styles.opWarn : ''}`}>{mockSensorHealth.lowBattery}</span></div>
              <div className={styles.opRow}><span className={styles.opLabel}>Prox. mtto.</span><span className={styles.opValue}>{new Date(mockSensorHealth.nextMaintenanceDate).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}</span></div>
            </div>
          </Card>
        </div>
      </div>

      <div className={styles.tableSection}>
        <h2 className={styles.sectionTitle}>Clientes</h2>
        <DataTable
          data={filteredClients}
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
                  {filteredClients.map((c) => (
                    <div key={c.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{c.name}</span>
                        <span className={styles.breakdownMeta}>{c.type === 'telecom' ? 'Telecom' : 'Piscifactoria'} - {formatTierName(c.aiAddon, c.maintenanceAddon, c.storageAddon, c.platformSupportAddon)}</span>
                      </div>
                      <span className={`${styles.statusBadge} ${statusClass(c.status)}`}>
                        {c.status === 'active' ? 'Activo' : c.status === 'churning' ? 'En riesgo' : 'Inactivo'}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail === 'critical-alerts' && (
              <>
                <h3 className={styles.modalTitle}>Alertas Criticas</h3>
                <p className={styles.modalSubtitle}>Dispositivos con alertas criticas sin atender</p>
                <div className={styles.breakdownList}>
                  {allAlerts.filter((a) => a.severity === 'critical' && !a.acknowledged).map((a) => (
                    <div key={a.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{a.title}</span>
                        <span className={styles.breakdownMeta}>{a.message}</span>
                        {a.deviceName && (
                          <span className={styles.breakdownMeta}>Dispositivo: {a.deviceName}</span>
                        )}
                        {a.deviceLocation && (
                          <span className={styles.breakdownMeta}>Ubicacion: {a.deviceLocation}</span>
                        )}
                        {a.assignedTechnician && (
                          <span className={styles.breakdownMeta}>Tecnico: {a.assignedTechnician}</span>
                        )}
                      </div>
                      <AlertBadge severity="critical" />
                    </div>
                  ))}
                  {allAlerts.filter((a) => a.severity === 'critical' && !a.acknowledged).length === 0 && (
                    <p className={styles.emptyState}>Sin alertas criticas</p>
                  )}
                </div>
              </>
            )}

            {detail === 'churn' && (
              <>
                <h3 className={styles.modalTitle}>Tasa de Churn</h3>
                <p className={styles.modalSubtitle}>Clientes en riesgo o que han cancelado</p>
                <div className={styles.modalTotal}>
                  <span>Churn Rate</span>
                  <strong>{formatPercent(churnRate)}</strong>
                </div>
                <div className={styles.breakdownList}>
                  {filteredClients.filter((c) => c.status === 'churning' || c.status === 'inactive').map((c) => {
                    const sensorIssue = mockSensorHealth.sensorsByClient.find((s) => s.clientName === c.name);
                    return (
                      <div key={c.id} className={styles.breakdownRow}>
                        <div className={styles.breakdownInfo}>
                          <span className={styles.breakdownName}>{c.name}</span>
                          <span className={styles.breakdownMeta}>{formatCurrency(c.subscription.monthlyPrice)}/mes - {formatTierName(c.aiAddon, c.maintenanceAddon, c.storageAddon, c.platformSupportAddon)}</span>
                          {sensorIssue && (
                            <span className={styles.breakdownMeta} style={{ color: 'var(--color-warning)' }}>
                              {sensorIssue.sensorsWithIssues} sensores con problemas
                            </span>
                          )}
                        </div>
                        <span className={`${styles.statusBadge} ${statusClass(c.status)}`}>
                          {c.status === 'churning' ? 'En riesgo' : 'Inactivo'}
                        </span>
                      </div>
                    );
                  })}
                  {filteredClients.filter((c) => c.status === 'churning' || c.status === 'inactive').length === 0 && (
                    <p className={styles.emptyState}>Sin clientes en riesgo</p>
                  )}
                </div>
              </>
            )}

            {detail === 'infrastructure' && (
              <>
                <h3 className={styles.modalTitle}>Estado de Infraestructura</h3>
                <p className={styles.modalSubtitle}>Detalle de torres y estanques monitoreados</p>
                {sector !== 'fishfarm' && (
                  <>
                    <h4 className={styles.breakdownSection}>Torres Telecom</h4>
                    <div className={styles.breakdownList}>
                      {mockTelecomTowers.map((t) => (
                        <div key={t.id} className={styles.breakdownRow}>
                          <div className={styles.breakdownInfo}>
                            <span className={styles.breakdownName}>{t.name}</span>
                            <span className={styles.breakdownMeta}>{t.location}</span>
                          </div>
                          <StatusIndicator status={t.overallStatus} />
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {sector !== 'telecom' && (
                  <>
                    <h4 className={styles.breakdownSection}>Estanques Piscifactoria</h4>
                    <div className={styles.breakdownList}>
                      {mockFishFarm.ponds.map((p) => (
                        <div key={p.id} className={styles.breakdownRow}>
                          <div className={styles.breakdownInfo}>
                            <span className={styles.breakdownName}>{p.name}</span>
                            <span className={styles.breakdownMeta}>{p.species} - {p.currentStock} peces</span>
                          </div>
                          <StatusIndicator status={p.status} />
                        </div>
                      ))}
                    </div>
                  </>
                )}
                <h4 className={styles.breakdownSection}>Clientes en Riesgo</h4>
                <div className={styles.breakdownList}>
                  {filteredClients.filter((c) => c.status === 'churning').map((c) => (
                    <div key={c.id} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{c.name}</span>
                        <span className={styles.breakdownMeta}>{c.type === 'telecom' ? 'Telecom' : 'Piscifactoria'} - {formatTierName(c.aiAddon, c.maintenanceAddon, c.storageAddon, c.platformSupportAddon)}</span>
                      </div>
                      <span className={`${styles.statusBadge} ${styles.statusChurning}`}>En riesgo</span>
                    </div>
                  ))}
                  {filteredClients.filter((c) => c.status === 'churning').length === 0 && (
                    <p className={styles.emptyState}>Sin clientes en riesgo</p>
                  )}
                </div>
              </>
            )}

            {detail === 'alerts-global' && (
              <>
                <h3 className={styles.modalTitle}>Alertas Globales</h3>
                <p className={styles.modalSubtitle}>Todas las alertas activas del sistema</p>
                <div className={styles.modalTotal}>
                  <span>Total alertas</span>
                  <strong>{allAlerts.length}</strong>
                </div>
                <div className={styles.breakdownList}>
                  {allAlerts
                    .filter((a) => !a.acknowledged)
                    .sort((a, b) => {
                      const order = { critical: 0, warning: 1, info: 2 };
                      return order[a.severity] - order[b.severity];
                    })
                    .map((a) => (
                      <div key={a.id} className={styles.breakdownRow}>
                        <div className={styles.breakdownInfo}>
                          <span className={styles.breakdownName}>{a.title}</span>
                          <span className={styles.breakdownMeta}>{a.message}</span>
                          {a.deviceName && <span className={styles.breakdownMeta}>Dispositivo: {a.deviceName}</span>}
                          {a.assignedTechnician && <span className={styles.breakdownMeta}>Tecnico: {a.assignedTechnician}</span>}
                        </div>
                        <AlertBadge severity={a.severity} />
                      </div>
                    ))}
                  {allAlerts.filter((a) => !a.acknowledged).length === 0 && (
                    <p className={styles.emptyState}>Sin alertas activas</p>
                  )}
                </div>
              </>
            )}

            {detail === 'clients-status' && (
              <>
                <h3 className={styles.modalTitle}>Clientes por Estado</h3>
                <p className={styles.modalSubtitle}>Detalle de todos los clientes y su estado actual</p>
                {(['active', 'churning', 'inactive'] as const).map((status) => {
                  const labels = { active: 'Activos', churning: 'En Riesgo', inactive: 'Inactivos' };
                  const clients = filteredClients.filter((c) => c.status === status);
                  if (clients.length === 0) return null;
                  return (
                    <div key={status}>
                      <h4 className={styles.breakdownSection}>
                        <span className={`${styles.statusBadge} ${statusClass(status)}`}>{labels[status]}</span>
                        {' '}{clients.length}
                      </h4>
                      <div className={styles.breakdownList}>
                        {clients.map((c) => (
                          <div key={c.id} className={styles.breakdownRow} onClick={() => { setDetail(null); navigate(`/app/admin/clients/${c.id}`); }}>
                            <div className={styles.breakdownInfo}>
                              <span className={styles.breakdownName}>{c.name}</span>
                              <span className={styles.breakdownMeta}>{c.type === 'telecom' ? 'Telecom' : 'Piscifactoria'} - {formatTierName(c.aiAddon, c.maintenanceAddon, c.storageAddon, c.platformSupportAddon)} - {formatCurrency(c.subscription.monthlyPrice)}/mes</span>
                            </div>
                            <span className={styles.breakdownValue}>&rarr;</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </>
            )}

            {detail === 'sensor-health' && (
              <>
                <h3 className={styles.modalTitle}>Salud de Sensores</h3>
                <p className={styles.modalSubtitle}>Estado detallado de los sensores desplegados</p>
                <div className={styles.modalTotal}>
                  <span>Sensores activos</span>
                  <strong>{mockSensorHealth.activeSensors} / {mockSensorHealth.totalSensors}</strong>
                </div>
                <div className={styles.breakdownList}>
                  <div className={styles.breakdownRow}>
                    <div className={styles.breakdownInfo}>
                      <span className={styles.breakdownName}>Sensores en linea</span>
                      <span className={styles.breakdownMeta}>Reportando datos normalmente</span>
                    </div>
                    <span className={styles.breakdownValue} style={{ color: 'var(--color-success)' }}>{mockSensorHealth.activeSensors}</span>
                  </div>
                  <div className={styles.breakdownRow}>
                    <div className={styles.breakdownInfo}>
                      <span className={styles.breakdownName}>Sensores offline</span>
                      <span className={styles.breakdownMeta}>Sin comunicacion</span>
                    </div>
                    <span className={styles.breakdownValue} style={{ color: 'var(--color-danger)' }}>{mockSensorHealth.totalSensors - mockSensorHealth.activeSensors}</span>
                  </div>
                  <div className={styles.breakdownRow}>
                    <div className={styles.breakdownInfo}>
                      <span className={styles.breakdownName}>Bateria baja</span>
                      <span className={styles.breakdownMeta}>Requieren recarga o reemplazo</span>
                    </div>
                    <span className={styles.breakdownValue} style={{ color: 'var(--color-warning)' }}>{mockSensorHealth.lowBattery}</span>
                  </div>
                  <div className={styles.breakdownRow}>
                    <div className={styles.breakdownInfo}>
                      <span className={styles.breakdownName}>Requieren mantenimiento</span>
                      <span className={styles.breakdownMeta}>Calibracion o revision programada</span>
                    </div>
                    <span className={styles.breakdownValue}>{mockSensorHealth.needsMaintenance}</span>
                  </div>
                </div>
                <h4 className={styles.breakdownSection}>Clientes con sensores problematicos</h4>
                <div className={styles.breakdownList}>
                  {mockSensorHealth.sensorsByClient.map((s) => (
                    <div key={s.clientName} className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>{s.clientName}</span>
                        <span className={styles.breakdownMeta}>Estado: {s.status === 'churning' ? 'En riesgo' : 'Inactivo'}</span>
                      </div>
                      <span className={styles.breakdownValue} style={{ color: 'var(--color-warning)' }}>{s.sensorsWithIssues} sensores</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {detail === 'billing' && (() => {
              const mttoRecords = mockMaintenanceRecords.filter((r) => r.date >= '2026-04-01');
              const partsCost = mttoRecords.reduce((s, r) => s + r.partsReplaced.reduce((ps, p) => ps + p.cost, 0), 0);
              const laborCost = mttoRecords.reduce((s, r) => s + r.laborCost, 0);
              const totalCosts = partsCost + laborCost;
              const margin = brutoMRR > 0 ? Math.round((netoMRR / brutoMRR) * 100) : 0;
              const plusClientsAll = mockClients.filter((c) => c.maintenanceAddon && c.status !== 'inactive');
              const thisMonth = mockInvoices.filter((inv) => inv.month === '2026-04');
              return (
                <>
                  <h3 className={styles.modalTitle}>Rentabilidad - Abril 2026</h3>
                  <p className={styles.modalSubtitle}>Desglose completo de ingresos por plan y costos</p>

                  <h4 className={styles.breakdownSection}>Ingresos por plan</h4>
                  <div className={styles.breakdownList}>
                    <div className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>Plataforma Base</span>
                        <span className={styles.breakdownMeta}>{filteredActiveClients.length} clientes · {formatCurrency(PRICING.platformMonthly)}/mes c/u</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(platformMRR)}</span>
                    </div>
                    <div className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>Add-on AI</span>
                        <span className={styles.breakdownMeta}>{aiClients.length} clientes · Reportes + predicciones</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(aiMRR)}</span>
                    </div>
                    <div className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>Add-on Mantenimiento</span>
                        <span className={styles.breakdownMeta}>{maintenanceClients.length} clientes · Mtto. preventivo instalaciones</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(maintenanceMRR)}</span>
                    </div>
                    <div className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>Add-on Almacenamiento</span>
                        <span className={styles.breakdownMeta}>{storageClients.length} clientes · {formatCurrency(PRICING.storagePerInfra)}/infra/mes</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(storageMRR)}</span>
                    </div>
                    <div className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>Add-on Soporte Plataforma</span>
                        <span className={styles.breakdownMeta}>{supportClients.length} clientes · {formatCurrency(PRICING.platformSupportMonthly)}/mes c/u</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(supportMRR)}</span>
                    </div>
                    <div className={styles.breakdownRow}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>Cuotas instalacion</span>
                        <span className={styles.breakdownMeta}>{firstYearClients.length} clientes en año 1</span>
                      </div>
                      <span className={styles.breakdownValue}>{formatCurrency(installMRR)}</span>
                    </div>
                    <div className={styles.breakdownRow} style={{ background: 'var(--color-accent-bg)' }}>
                      <span className={styles.breakdownName} style={{ color: 'var(--color-accent)' }}><strong>Ingreso bruto</strong></span>
                      <span className={styles.breakdownValue} style={{ color: 'var(--color-accent)' }}><strong>{formatCurrency(brutoMRR)}</strong></span>
                    </div>
                  </div>

                  <h4 className={styles.breakdownSection}>Costos operativos (Equipos reemplazados)</h4>
                  <div className={styles.breakdownList}>
                    <div className={styles.breakdownRow}>
                      <span className={styles.breakdownName}>Equipos y repuestos</span>
                      <span className={styles.breakdownValue} style={{ color: 'var(--color-danger)' }}>-{formatCurrency(partsCost)}</span>
                    </div>
                    <div className={styles.breakdownRow}>
                      <span className={styles.breakdownName}>Mano de obra</span>
                      <span className={styles.breakdownValue} style={{ color: 'var(--color-success)' }}>Incluida en suscripcion</span>
                    </div>
                    <div className={styles.breakdownRow}>
                      <span className={styles.breakdownName}><strong>Total costos</strong></span>
                      <span className={styles.breakdownValue} style={{ color: 'var(--color-danger)' }}><strong>-{formatCurrency(totalCosts)}</strong></span>
                    </div>
                  </div>

                  <div className={styles.breakdownList}>
                    <div className={styles.breakdownRow} style={{ background: 'var(--color-success-bg)' }}>
                      <span className={styles.breakdownName} style={{ color: 'var(--color-success)' }}><strong>Ingreso neto</strong></span>
                      <span className={styles.breakdownValue} style={{ color: 'var(--color-success)' }}><strong>{formatCurrency(netoMRR)}</strong></span>
                    </div>
                    <div className={styles.breakdownRow}>
                      <span className={styles.breakdownName}>Margen de utilidad</span>
                      <span className={styles.breakdownValue}>{margin}%</span>
                    </div>
                  </div>

                  <h4 className={styles.breakdownSection}>Neto por cliente con Mantenimiento</h4>
                  <div className={styles.breakdownList}>
                    {plusClientsAll.map((c) => {
                      const cInv = thisMonth.filter((inv) => inv.clientId === c.id);
                      const cBruto = cInv.reduce((s, inv) => s + inv.subtotal, 0);
                      const cRecords = mttoRecords.filter((r) => r.clientName === c.name);
                      const cCosts = cRecords.reduce((s, r) => s + r.partsReplaced.reduce((ps, p) => ps + p.cost, 0) + r.laborCost, 0);
                      const cNeto = cBruto - cCosts;
                      return (
                        <div key={c.id} className={styles.breakdownRow}>
                          <div className={styles.breakdownInfo}>
                            <span className={styles.breakdownName}>{c.name}</span>
                            <span className={styles.breakdownMeta}>Bruto: {formatCurrency(cBruto)} · Costos: {formatCurrency(cCosts)}</span>
                          </div>
                          <span className={styles.breakdownValue} style={{ color: cNeto >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>{formatCurrency(cNeto)}</span>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}

            <div className={styles.modalActions}>
              <Button variant="secondary" onClick={() => setDetail(null)}>Cerrar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
