import { useState } from 'react';
import { Card } from '../../../Components/Card';
import { StatCard } from '../../../Components/StatCard';
import { ExportButton } from '../../../Components/ExportButton';
import { mockClients, mockInvoices, mockMaintenanceRecords, PRICING, calculateInstallationMonthly, calculateInstallationTotal, getInstallationDiscount } from '../../../Data';
import { formatCurrency, formatTierName } from '../../../Utils';
import type { Client } from '../../../Types';
import styles from './BillingDashboard.module.css';

type SectorFilter = 'all' | 'telecom' | 'fishfarm';

interface MonthDetail {
  month: string;
  platform: number;
  ai: number;
  maintenance: number;
  storage: number;
  support: number;
  installment: number;
  equipmentCosts: { description: string; cost: number }[];
  total: number;
}

/** Genera el historial de facturación mensual de un cliente */
const generateMonthlyHistory = (client: Client): MonthDetail[] => {
  const start = new Date(client.subscription.startDate);
  const end = client.status === 'inactive' ? new Date(client.subscription.endDate) : new Date();
  const months: MonthDetail[] = [];

  const installTotal = calculateInstallationTotal(client.installations, client.withDevices);
  const installMonthly = calculateInstallationMonthly(client.installations, client.withDevices);

  const current = new Date(start.getFullYear(), start.getMonth(), 1);
  let monthIndex = 0;

  while (current <= end) {
    const monthStr = current.toISOString().slice(0, 7);
    const isFirstYear = monthIndex < 12;

    // Soporte de plataforma se activa 6 meses después
    const supportActive = client.platformSupportAddon && monthIndex >= PRICING.platformSupportActivationMonths;

    const platform = PRICING.platformMonthly;
    const ai = client.aiAddon ? PRICING.aiMonthly : 0;
    const maintenance = client.maintenanceAddon ? PRICING.maintenanceMonthly : 0;
    const storage = client.storageAddon ? PRICING.storagePerInfra * client.infraCount : 0;
    const support = supportActive ? PRICING.platformSupportMonthly : 0;
    const installment = isFirstYear ? installMonthly : 0;

    // Buscar equipos de mantenimiento facturados este mes
    const mttoRecords = mockMaintenanceRecords.filter(
      (r) => r.clientName === client.name && r.date.startsWith(monthStr),
    );
    const equipmentCosts = mttoRecords.flatMap((r) =>
      r.partsReplaced.map((p) => ({ description: p.name, cost: p.cost })),
    );
    const equipmentTotal = equipmentCosts.reduce((s, e) => s + e.cost, 0);

    const total = platform + ai + maintenance + storage + support + installment + equipmentTotal;

    months.push({
      month: monthStr,
      platform,
      ai,
      maintenance,
      storage,
      support,
      installment,
      equipmentCosts,
      total,
    });

    current.setMonth(current.getMonth() + 1);
    monthIndex++;
  }

  return months;
};

const formatMonth = (m: string) => {
  const [y, mo] = m.split('-');
  const names = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  return `${names[parseInt(mo) - 1]} ${y}`;
};

export const BillingDashboard = () => {
  const [sector, setSector] = useState<SectorFilter>('all');
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  const filteredClients = sector === 'all'
    ? mockClients
    : mockClients.filter((c) => c.type === sector);

  // Stats globales
  const activeClients = filteredClients.filter((c) => c.status !== 'inactive');
  const totalMRR = activeClients.reduce((s, c) => s + c.subscription.monthlyPrice, 0);
  const totalInstallValue = activeClients.reduce(
    (s, c) => s + calculateInstallationTotal(c.installations, c.withDevices),
    0,
  );
  const totalBilledFromInvoices = mockInvoices
    .filter((inv) => sector === 'all' || mockClients.find((c) => c.id === inv.clientId)?.type === sector)
    .reduce((s, inv) => s + inv.subtotal, 0);
  const pendingInvoices = mockInvoices
    .filter((inv) => inv.status === 'pending' || inv.status === 'open')
    .filter((inv) => sector === 'all' || mockClients.find((c) => c.id === inv.clientId)?.type === sector)
    .reduce((s, inv) => s + inv.subtotal, 0);

  // Client history
  const expandedClient = selectedClient ? mockClients.find((c) => c.id === selectedClient) : null;
  const expandedHistory = expandedClient ? generateMonthlyHistory(expandedClient) : [];
  const expandedMonthDetail = selectedMonth ? expandedHistory.find((m) => m.month === selectedMonth) : null;

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Facturacion por Cliente</h1>
          <p className={styles.subtitle}>Historial detallado de facturacion, instalaciones y planes de cada empresa</p>
        </div>
        <ExportButton label="Exportar" format="PDF" />
      </div>

      <div className={styles.filtersRow}>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Sector:</span>
          <div className={styles.filterRow}>
            {([['all', 'Todos'], ['telecom', 'Telecom'], ['fishfarm', 'Piscifactoria']] as const).map(([key, label]) => (
              <button
                key={key}
                className={`${styles.filterBtn} ${sector === key ? styles.filterActive : ''}`}
                onClick={() => { setSector(key); setSelectedClient(null); setSelectedMonth(null); }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <StatCard title="MRR Actual" value={formatCurrency(totalMRR)} variant="default" />
        <StatCard title="Valor Instalaciones" value={formatCurrency(totalInstallValue)} variant="default" />
        <StatCard title="Total Facturado" value={formatCurrency(totalBilledFromInvoices)} variant="default" />
        <StatCard title="Pendiente Cobro" value={formatCurrency(pendingInvoices)} variant={pendingInvoices > 0 ? 'warning' : 'success'} />
      </div>

      <div className={styles.clientList}>
        {filteredClients.map((client) => {
          const isExpanded = selectedClient === client.id;
          const discount = getInstallationDiscount(client.installations);
          const installTotal = calculateInstallationTotal(client.installations, client.withDevices);
          const installMonthly = calculateInstallationMonthly(client.installations, client.withDevices);
          const history = isExpanded ? expandedHistory : [];
          const totalBilled = history.reduce((s, m) => s + m.total, 0);

          return (
            <Card key={client.id}>
              <div
                className={styles.clientCard}
                onClick={() => {
                  setSelectedClient(isExpanded ? null : client.id);
                  setSelectedMonth(null);
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className={styles.clientHeader}>
                  <div className={styles.clientInfo}>
                    <span className={styles.clientName}>{client.name}</span>
                    <div className={styles.clientMeta}>
                      <span className={`${styles.badge} ${client.type === 'telecom' ? styles.badgeTelecom : styles.badgeFishfarm}`}>
                        {client.type === 'telecom' ? 'Telecom' : 'Piscifactoria'}
                      </span>
                      <span className={`${styles.badge} ${styles.badgePlan}`}>
                        {formatTierName(client.aiAddon, client.maintenanceAddon, client.storageAddon, client.platformSupportAddon)}
                      </span>
                      {client.status === 'inactive' && (
                        <span className={`${styles.badge} ${styles.badgeInactive}`}>Inactivo</span>
                      )}
                      <span>Desde: {formatMonth(client.subscription.startDate.slice(0, 7))}</span>
                      <span>{client.installations} instalacion(es) {client.withDevices ? 'con' : 'sin'} dispositivos</span>
                    </div>
                  </div>
                  <div className={styles.clientRevenue}>
                    <div className={styles.revenueLabel}>Mensualidad</div>
                    <div className={styles.revenueValue}>{formatCurrency(client.subscription.monthlyPrice)}</div>
                  </div>
                </div>

                {/* Installation summary - always visible */}
                <div className={styles.installRow}>
                  <span className={styles.installLabel}>
                    Instalacion: {client.installations} x {formatCurrency(client.withDevices ? PRICING.installWithDevices : PRICING.installWithoutDevices)}
                    {discount > 0 ? ` (-${discount * 100}% dto.)` : ''}
                  </span>
                  <span className={styles.installValue}>
                    Total: {formatCurrency(installTotal)} ({formatCurrency(installMonthly)}/mes x 12)
                  </span>
                </div>
              </div>

              {/* Expanded: monthly history */}
              {isExpanded && (
                <>
                  <div className={styles.installRow} style={{ marginTop: 'var(--space-sm)' }}>
                    <span className={styles.installLabel}>Total facturado historico ({history.length} meses)</span>
                    <span className={styles.installValue}>{formatCurrency(totalBilled)}</span>
                  </div>

                  <div className={styles.monthsGrid}>
                    {history.map((m) => (
                      <div
                        key={m.month}
                        className={`${styles.monthCard} ${selectedMonth === m.month ? styles.monthCardActive : ''}`}
                        onClick={(e) => { e.stopPropagation(); setSelectedMonth(selectedMonth === m.month ? null : m.month); }}
                      >
                        <span className={styles.monthName}>{formatMonth(m.month)}</span>
                        <span className={styles.monthTotal}>{formatCurrency(m.total)}</span>
                        {m.installment > 0 && (
                          <span className={styles.monthInstall}>+cuota inst.</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Month detail panel */}
                  {expandedMonthDetail && (
                    <div className={styles.detailPanel}>
                      <div className={styles.detailTitle}>Detalle - {formatMonth(expandedMonthDetail.month)}</div>
                      <div className={styles.detailList}>
                        <div className={styles.detailItem}>
                          <span className={styles.detailItemLabel}>Plataforma de monitoreo (precio fijo)</span>
                          <span className={styles.detailItemValue}>{formatCurrency(expandedMonthDetail.platform)}</span>
                        </div>
                        {expandedMonthDetail.ai > 0 && (
                          <div className={styles.detailItem}>
                            <span className={styles.detailItemLabel}>Add-on AI</span>
                            <span className={styles.detailItemValue}>{formatCurrency(expandedMonthDetail.ai)}</span>
                          </div>
                        )}
                        {expandedMonthDetail.maintenance > 0 && (
                          <div className={styles.detailItem}>
                            <span className={styles.detailItemLabel}>Add-on Mantenimiento (mano de obra incluida)</span>
                            <span className={styles.detailItemValue}>{formatCurrency(expandedMonthDetail.maintenance)}</span>
                          </div>
                        )}
                        {expandedMonthDetail.storage > 0 && (
                          <div className={styles.detailItem}>
                            <span className={styles.detailItemLabel}>Almacenamiento ({expandedClient!.infraCount} infra x {formatCurrency(PRICING.storagePerInfra)})</span>
                            <span className={styles.detailItemValue}>{formatCurrency(expandedMonthDetail.storage)}</span>
                          </div>
                        )}
                        {expandedMonthDetail.support > 0 && (
                          <div className={styles.detailItem}>
                            <span className={styles.detailItemLabel}>Soporte y Servicio de Plataforma</span>
                            <span className={styles.detailItemValue}>{formatCurrency(expandedMonthDetail.support)}</span>
                          </div>
                        )}
                        {client.platformSupportAddon && expandedMonthDetail.support === 0 && (
                          <div className={styles.detailItem}>
                            <span className={styles.detailItemLabel} style={{ color: 'var(--color-text-muted)' }}>Soporte Plataforma (se activa mes {PRICING.platformSupportActivationMonths + 1})</span>
                            <span className={styles.detailItemValue} style={{ color: 'var(--color-text-muted)' }}>-</span>
                          </div>
                        )}
                        {expandedMonthDetail.installment > 0 && (
                          <>
                            <div className={styles.detailDivider} />
                            <div className={styles.detailItem}>
                              <span className={styles.detailItemLabel}>Cuota instalacion (año 1 de 12)</span>
                              <span className={styles.detailItemValue}>{formatCurrency(expandedMonthDetail.installment)}</span>
                            </div>
                          </>
                        )}

                        {expandedMonthDetail.equipmentCosts.length > 0 && (
                          <div className={styles.mttoSection}>
                            <div className={styles.mttoTitle}>Equipos reemplazados (mantenimiento)</div>
                            {expandedMonthDetail.equipmentCosts.map((eq, i) => (
                              <div key={i} className={styles.mttoItem}>
                                <span>{eq.description}</span>
                                <span>{formatCurrency(eq.cost)}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className={styles.detailTotal}>
                          <span>Total del mes</span>
                          <span>{formatCurrency(expandedMonthDetail.total)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
