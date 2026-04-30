import { useState } from 'react';
import { Card } from '../../Components/Card';
import { StatCard } from '../../Components/StatCard';
import { AlertBadge } from '../../Components/AlertBadge';
import { Button } from '../../Components/Button';
import { ExportButton } from '../../Components/ExportButton';
import { useAuth } from '../../Contexts/Auth';
import { mockClients, mockInvoices, mockMaintenanceRecords } from '../../Data';
import { formatCurrency, formatDate } from '../../Utils';
import type { Invoice } from '../../Data/mockInvoices';
import type { MaintenanceRecord } from '../../Data/mockMaintenance';
import styles from './MaintenanceLog.module.css';

const typeLabels: Record<string, string> = { platform: 'Plataforma', maintenance: 'Mantenimiento', installation: 'Instalacion' };
const statusLabels: Record<string, string> = { paid: 'Pagada', pending: 'Pendiente', overdue: 'Vencida', open: 'Mes actual' };
const statusSeverity: Record<string, 'info' | 'warning' | 'critical'> = { paid: 'info', pending: 'warning', overdue: 'critical', open: 'info' };
const mTypeLabels: Record<string, string> = { preventive: 'Preventivo', corrective: 'Correctivo', upgrade: 'Mejora' };
const mTypeSeverity: Record<string, 'info' | 'warning' | 'critical'> = { preventive: 'info', corrective: 'warning', upgrade: 'critical' };

type Tab = 'invoices' | 'maintenance';
type DetailType = 'total-billed' | 'pending-amount' | 'overdue' | 'mtto-cost' | null;

export const MaintenanceLog = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [tab, setTab] = useState<Tab>('invoices');
  const [detail, setDetail] = useState<DetailType>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [selectedMtto, setSelectedMtto] = useState<MaintenanceRecord | null>(null);
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [clientFilter, setClientFilter] = useState<string>('');

  // Filtrado para admin
  const allActiveClients = mockClients.filter((c) => c.status !== 'inactive');
  const filterByClient = (clientName: string) => {
    if (!isAdmin) return clientName === user?.company;
    if (clientFilter) return clientName === clientFilter;
    if (sectorFilter === 'telecom') return mockClients.find((c) => c.name === clientName)?.type === 'telecom';
    if (sectorFilter === 'fishfarm') return mockClients.find((c) => c.name === clientName)?.type === 'fishfarm';
    return true;
  };

  const invoices = (isAdmin ? mockInvoices : mockInvoices.filter((inv) => inv.clientName === user?.company))
    .filter((inv) => filterByClient(inv.clientName));
  const records = (isAdmin ? mockMaintenanceRecords : mockMaintenanceRecords.filter((r) => r.clientName === user?.company))
    .filter((r) => filterByClient(r.clientName));

  const filteredInvoices = monthFilter === 'all' ? invoices : invoices.filter((inv) => inv.month === monthFilter);
  const months = [...new Set(invoices.map((inv) => inv.month))].sort().reverse();

  const totalBilled = invoices.reduce((s, inv) => s + inv.subtotal, 0);
  const pendingAmount = invoices.filter((inv) => inv.status === 'pending' || inv.status === 'open').reduce((s, inv) => s + inv.subtotal, 0);
  const overdueAmount = invoices.filter((inv) => inv.status === 'overdue').reduce((s, inv) => s + inv.subtotal, 0);
  const mttoCost = invoices.filter((inv) => inv.type === 'maintenance').reduce((s, inv) => s + inv.subtotal, 0);

  const currentMonthInvoices = invoices.filter((inv) => inv.month === '2026-04');
  const platformThisMonth = currentMonthInvoices.filter((inv) => inv.type === 'platform').reduce((s, inv) => s + inv.subtotal, 0);
  const mttoThisMonth = currentMonthInvoices.filter((inv) => inv.type === 'maintenance').reduce((s, inv) => s + inv.subtotal, 0);

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>{isAdmin ? 'Facturacion Global' : 'Facturacion'}</h1>
          <p className={styles.subtitle}>
            {isAdmin ? 'Facturas y mantenimientos de todos los clientes' : `Historial de facturas y mantenimientos - ${user?.company}`}
          </p>
        </div>
        <ExportButton label="Exportar" format="PDF" />
      </div>

      <div className={styles.statsGrid}>
        <div onClick={() => setDetail('total-billed')} className={styles.clickable}>
          <StatCard title="Total Facturado" value={formatCurrency(totalBilled)} variant="default" />
        </div>
        <div onClick={() => setDetail('pending-amount')} className={styles.clickable}>
          <StatCard title="Por Cobrar" value={formatCurrency(pendingAmount)} variant={pendingAmount > 0 ? 'warning' : 'success'} />
        </div>
        <div onClick={() => setDetail('overdue')} className={styles.clickable}>
          <StatCard title="Vencidas" value={formatCurrency(overdueAmount)} variant={overdueAmount > 0 ? 'danger' : 'success'} />
        </div>
        <div onClick={() => setDetail('mtto-cost')} className={styles.clickable}>
          <StatCard title="Costos Mtto." value={formatCurrency(mttoCost)} variant="default" />
        </div>
      </div>

      {isAdmin && (
        <div className={styles.adminFilters}>
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Vista:</span>
            <div className={styles.filterRow}>
              {([['all', 'General'], ['telecom', 'Telecom'], ['fishfarm', 'Piscifactoria']] as const).map(([key, label]) => (
                <button key={key} className={`${styles.filterBtn} ${sectorFilter === key && !clientFilter ? styles.filterActive : ''}`} onClick={() => { setSectorFilter(key); setClientFilter(''); }}>{label}</button>
              ))}
            </div>
          </div>
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Cliente:</span>
            <select className={styles.filterSelect} value={clientFilter} onChange={(e) => { setClientFilter(e.target.value); if (e.target.value) setSectorFilter('all'); }}>
              <option value="">Todos</option>
              {allActiveClients.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
        </div>
      )}

      {/* Resumen mes actual */}
      <Card>
        <h3 className={styles.opTitle}>Mes Actual (Abril 2026)</h3>
        <div className={styles.currentMonth}>
          <div className={styles.cmItem}>
            <span className={styles.cmLabel}>Factura base (plataforma)</span>
            <span className={styles.cmValue}>{formatCurrency(platformThisMonth)}</span>
          </div>
          <div className={styles.cmItem}>
            <span className={styles.cmLabel}>Mantenimientos realizados</span>
            <span className={styles.cmValue}>{formatCurrency(mttoThisMonth)}</span>
          </div>
          <div className={`${styles.cmItem} ${styles.cmTotal}`}>
            <span className={styles.cmLabel}>Total mes en curso</span>
            <strong className={styles.cmValue}>{formatCurrency(platformThisMonth + mttoThisMonth)}</strong>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className={styles.tabRow}>
        <button className={`${styles.tabBtn} ${tab === 'invoices' ? styles.tabActive : ''}`} onClick={() => setTab('invoices')}>Facturas</button>
        <button className={`${styles.tabBtn} ${tab === 'maintenance' ? styles.tabActive : ''}`} onClick={() => setTab('maintenance')}>Mantenimientos</button>
        {tab === 'invoices' && (
          <select className={styles.monthSelect} value={monthFilter} onChange={(e) => setMonthFilter(e.target.value)}>
            <option value="all">Todos los meses</option>
            {months.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        )}
      </div>

      {tab === 'invoices' && (
        <div className={styles.invoiceList}>
          {filteredInvoices.sort((a, b) => b.month.localeCompare(a.month) || a.type.localeCompare(b.type)).map((inv) => (
            <Card key={inv.id}>
              <div className={styles.invoiceCard} onClick={() => setSelectedInvoice(inv)}>
                <div className={styles.invoiceHeader}>
                  <div>
                    <span className={styles.invoiceMonth}>{inv.month}</span>
                    <span className={`${styles.typeBadge} ${inv.type === 'maintenance' ? styles.typeMtto : styles.typePlatform}`}>
                      {typeLabels[inv.type]}
                    </span>
                    {isAdmin && <span className={styles.invoiceClient}>{inv.clientName}</span>}
                  </div>
                  <AlertBadge severity={statusSeverity[inv.status]} label={statusLabels[inv.status]} />
                </div>
                <div className={styles.invoiceItems}>
                  {inv.items.map((item, i) => (
                    <span key={i} className={styles.invoiceItemTag}>{item.description}</span>
                  ))}
                </div>
                <div className={styles.invoiceFooter}>
                  <span className={styles.invoiceDue}>Vence: {formatDate(inv.dueDate)}</span>
                  <span className={styles.invoiceTotal}>{formatCurrency(inv.subtotal)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'maintenance' && (
        <div className={styles.invoiceList}>
          {records.sort((a, b) => b.date.localeCompare(a.date)).map((r) => (
            <Card key={r.id}>
              <div className={styles.invoiceCard} onClick={() => setSelectedMtto(r)}>
                <div className={styles.invoiceHeader}>
                  <div>
                    <AlertBadge severity={mTypeSeverity[r.type]} label={mTypeLabels[r.type]} />
                    <span className={styles.invoiceClient}>{r.description}</span>
                  </div>
                  <span className={`${styles.stBadge} ${styles[`st-${r.status}`]}`}>{r.status === 'paid' ? 'Pagado' : r.status === 'invoiced' ? 'Facturado' : 'Completado'}</span>
                </div>
                <div className={styles.invoiceItems}>
                  {r.partsReplaced.map((p) => <span key={p.name} className={styles.invoiceItemTag}>{p.name}</span>)}
                </div>
                <div className={styles.invoiceFooter}>
                  <span className={styles.invoiceDue}>{formatDate(r.date)} · {r.siteName} {isAdmin ? `· ${r.clientName}` : ''} · {r.technicianName}</span>
                  <span className={styles.invoiceTotal}>{formatCurrency(r.totalCost)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Stat detail modals */}
      {detail && (
        <div className={styles.modalOverlay} onClick={() => setDetail(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            {detail === 'total-billed' && (
              <>
                <h3 className={styles.modalTitle}>Total Facturado</h3>
                <div className={styles.modalTotal}><span>Total</span><strong>{formatCurrency(totalBilled)}</strong></div>
                <div className={styles.breakdownList}>
                  <div className={styles.breakdownRow}><span className={styles.breakdownName}>Plataforma</span><span className={styles.breakdownValue}>{formatCurrency(totalBilled - mttoCost)}</span></div>
                  <div className={styles.breakdownRow}><span className={styles.breakdownName}>Mantenimientos</span><span className={styles.breakdownValue}>{formatCurrency(mttoCost)}</span></div>
                </div>
                {isAdmin && (<><h4 className={styles.subsectionTitle}>Por cliente</h4><div className={styles.breakdownList}>{[...new Set(invoices.map((inv) => inv.clientName))].map((name) => { const t = invoices.filter((inv) => inv.clientName === name).reduce((s, inv) => s + inv.subtotal, 0); return (<div key={name} className={styles.breakdownRow}><span className={styles.breakdownName}>{name}</span><span className={styles.breakdownValue}>{formatCurrency(t)}</span></div>); })}</div></>)}
              </>
            )}
            {detail === 'pending-amount' && (
              <>
                <h3 className={styles.modalTitle}>Facturas Pendientes</h3>
                <div className={styles.modalTotal}><span>Total por cobrar</span><strong>{formatCurrency(pendingAmount)}</strong></div>
                <div className={styles.breakdownList}>
                  {invoices.filter((inv) => inv.status === 'pending' || inv.status === 'open').map((inv) => (
                    <div key={inv.id} className={styles.breakdownRow} onClick={() => { setDetail(null); setSelectedInvoice(inv); }}>
                      <div className={styles.breakdownInfo}><span className={styles.breakdownName}>{inv.month} - {typeLabels[inv.type]}</span><span className={styles.breakdownMeta}>{isAdmin ? inv.clientName + ' · ' : ''}Vence: {formatDate(inv.dueDate)}</span></div>
                      <span className={styles.breakdownValue}>{formatCurrency(inv.subtotal)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
            {detail === 'overdue' && (
              <>
                <h3 className={styles.modalTitle}>Facturas Vencidas</h3>
                <div className={styles.modalTotal}><span>Total vencido</span><strong style={{ color: 'var(--color-danger)' }}>{formatCurrency(overdueAmount)}</strong></div>
                <div className={styles.breakdownList}>
                  {invoices.filter((inv) => inv.status === 'overdue').map((inv) => (
                    <div key={inv.id} className={styles.breakdownRow} onClick={() => { setDetail(null); setSelectedInvoice(inv); }}>
                      <div className={styles.breakdownInfo}><span className={styles.breakdownName}>{inv.month} - {typeLabels[inv.type]}</span><span className={styles.breakdownMeta}>{isAdmin ? inv.clientName + ' · ' : ''}Vencio: {formatDate(inv.dueDate)}</span></div>
                      <span className={styles.breakdownValue} style={{ color: 'var(--color-danger)' }}>{formatCurrency(inv.subtotal)}</span>
                    </div>
                  ))}
                  {overdueAmount === 0 && <p className={styles.emptyState}>Sin facturas vencidas</p>}
                </div>
              </>
            )}
            {detail === 'mtto-cost' && (
              <>
                <h3 className={styles.modalTitle}>Costos de Mantenimiento</h3>
                <div className={styles.modalTotal}><span>Total mantenimientos</span><strong>{formatCurrency(mttoCost)}</strong></div>
                <div className={styles.breakdownList}>
                  {invoices.filter((inv) => inv.type === 'maintenance').map((inv) => (
                    <div key={inv.id} className={styles.breakdownRow} onClick={() => { setDetail(null); setSelectedInvoice(inv); }}>
                      <div className={styles.breakdownInfo}><span className={styles.breakdownName}>{inv.month} {isAdmin ? `- ${inv.clientName}` : ''}</span><span className={styles.breakdownMeta}>{inv.items.map((i) => i.description).join(', ')}</span></div>
                      <span className={styles.breakdownValue}>{formatCurrency(inv.subtotal)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
            <div className={styles.modalActions}><Button variant="secondary" onClick={() => setDetail(null)}>Cerrar</Button></div>
          </div>
        </div>
      )}

      {/* Invoice detail modal */}
      {selectedInvoice && (
        <div className={styles.modalOverlay} onClick={() => setSelectedInvoice(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.invoiceDetailHeader}>
              <div>
                <h3 className={styles.modalTitle}>Factura #{selectedInvoice.id}</h3>
                <span className={styles.invoiceDetailMeta}>{selectedInvoice.month} · {typeLabels[selectedInvoice.type]} {isAdmin ? `· ${selectedInvoice.clientName}` : ''}</span>
              </div>
              <AlertBadge severity={statusSeverity[selectedInvoice.status]} label={statusLabels[selectedInvoice.status]} />
            </div>
            <table className={styles.invoiceTable}>
              <thead><tr><th>Descripcion</th><th>Cant.</th><th>Precio unit.</th><th>Total</th></tr></thead>
              <tbody>
                {selectedInvoice.items.map((item, i) => (
                  <tr key={i}><td>{item.description}</td><td>{item.quantity}</td><td>{formatCurrency(item.unitPrice)}</td><td>{formatCurrency(item.total)}</td></tr>
                ))}
              </tbody>
              <tfoot><tr><td colSpan={3}><strong>Total</strong></td><td><strong>{formatCurrency(selectedInvoice.subtotal)}</strong></td></tr></tfoot>
            </table>
            <div className={styles.invoiceDetailInfo}>
              <div className={styles.detailRow}><span>Vencimiento</span><span>{formatDate(selectedInvoice.dueDate)}</span></div>
              {selectedInvoice.paidDate && <div className={styles.detailRow}><span>Fecha de pago</span><span style={{ color: 'var(--color-success)' }}>{formatDate(selectedInvoice.paidDate)}</span></div>}
            </div>
            <div className={styles.modalActions}><Button variant="secondary" onClick={() => setSelectedInvoice(null)}>Cerrar</Button></div>
          </div>
        </div>
      )}

      {/* Maintenance detail modal */}
      {selectedMtto && (
        <div className={styles.modalOverlay} onClick={() => setSelectedMtto(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.invoiceDetailHeader}>
              <AlertBadge severity={mTypeSeverity[selectedMtto.type]} label={mTypeLabels[selectedMtto.type]} />
              <span className={`${styles.stBadge} ${styles[`st-${selectedMtto.status}`]}`}>{selectedMtto.status === 'paid' ? 'Pagado' : selectedMtto.status === 'invoiced' ? 'Facturado' : 'Completado'}</span>
            </div>
            <h3 className={styles.modalTitle}>{selectedMtto.description}</h3>
            <div className={styles.invoiceDetailInfo}>
              <div className={styles.detailRow}><span>Fecha</span><span>{formatDate(selectedMtto.date)}</span></div>
              <div className={styles.detailRow}><span>Sitio</span><span>{selectedMtto.siteName}</span></div>
              {isAdmin && <div className={styles.detailRow}><span>Cliente</span><span>{selectedMtto.clientName}</span></div>}
              <div className={styles.detailRow}><span>Tecnico</span><span>{selectedMtto.technicianName}</span></div>
              <div className={styles.detailRow}><span>Mano de obra</span><span style={{ color: 'var(--color-success)' }}>Incluida en suscripcion</span></div>
            </div>
            <h4 className={styles.subsectionTitle}>Equipos reemplazados</h4>
            <div className={styles.breakdownList}>
              {selectedMtto.partsReplaced.map((p) => (
                <div key={p.name} className={styles.breakdownRow}><span className={styles.breakdownName}>{p.name}</span><span className={styles.breakdownValue}>{formatCurrency(p.cost)}</span></div>
              ))}
            </div>
            <div className={styles.costTotal}><span>Total</span><strong>{formatCurrency(selectedMtto.totalCost)}</strong></div>
            <div className={styles.modalActions}><Button variant="secondary" onClick={() => setSelectedMtto(null)}>Cerrar</Button></div>
          </div>
        </div>
      )}
    </div>
  );
};
