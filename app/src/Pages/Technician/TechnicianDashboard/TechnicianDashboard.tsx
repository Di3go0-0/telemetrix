import { useState } from 'react';
import { Card } from '../../../Components/Card';
import { StatCard } from '../../../Components/StatCard';
import { AlertBadge } from '../../../Components/AlertBadge';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { Button } from '../../../Components/Button';
import { ExportButton } from '../../../Components/ExportButton';
import { useAuth } from '../../../Contexts/Auth';
import { mockWorkOrders, mockTechnicians } from '../../../Data';
import { formatNumber } from '../../../Utils';
import type { WorkOrder } from '../../../Types';
import styles from './TechnicianDashboard.module.css';

type FilterStatus = 'all' | 'pending' | 'in-progress' | 'completed';
type DetailType = 'pending' | 'in-progress' | 'completed' | 'high-priority' | 'by-type' | 'by-client' | 'schedule' | null;

const statusLabels: Record<string, string> = {
  pending: 'Pendiente',
  'in-progress': 'En progreso',
  completed: 'Completada',
};

const typeLabels: Record<string, string> = {
  installation: 'Instalacion',
  maintenance: 'Mantenimiento',
  repair: 'Reparacion',
};

const typeIcons: Record<string, string> = {
  installation: '🔧',
  maintenance: '⚙️',
  repair: '🛠️',
};

const priorityMap: Record<string, 'critical' | 'warning' | 'info'> = {
  high: 'critical',
  medium: 'warning',
  low: 'info',
};

const priorityLabels: Record<string, string> = {
  high: 'Alta',
  medium: 'Media',
  low: 'Baja',
};

export const TechnicianDashboard = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [selectedOrder, setSelectedOrder] = useState<WorkOrder | null>(null);
  const [detail, setDetail] = useState<DetailType>(null);

  const techProfile = mockTechnicians.find((t) => t.id === 'tech-001');
  const myOrders = mockWorkOrders.filter((wo) => wo.assignedTechnicianId === 'tech-001');

  const filtered = filter === 'all' ? myOrders : myOrders.filter((wo) => wo.status === filter);
  const pendingOrders = myOrders.filter((wo) => wo.status === 'pending');
  const inProgressOrders = myOrders.filter((wo) => wo.status === 'in-progress');
  const completedOrders = myOrders.filter((wo) => wo.status === 'completed');
  const highPriorityOrders = myOrders.filter((wo) => wo.priority === 'high' && wo.status !== 'completed');

  // Agrupaciones para modales
  const byType = myOrders.reduce((acc, wo) => {
    acc[wo.type] = (acc[wo.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byClient = myOrders.reduce((acc, wo) => {
    if (!acc[wo.clientName]) acc[wo.clientName] = { total: 0, pending: 0, siteType: wo.siteType };
    acc[wo.clientName].total++;
    if (wo.status === 'pending') acc[wo.clientName].pending++;
    return acc;
  }, {} as Record<string, { total: number; pending: number; siteType: string }>);

  const todayStr = '2026-04-26';
  const upcoming = myOrders
    .filter((wo) => wo.status !== 'completed' && wo.scheduledDate >= todayStr)
    .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));

  const renderOrderList = (orders: WorkOrder[]) => (
    <div className={styles.breakdownList}>
      {orders.map((wo) => (
        <div key={wo.id} className={styles.breakdownRow} onClick={() => { setDetail(null); setSelectedOrder(wo); }}>
          <div className={styles.breakdownInfo}>
            <span className={styles.breakdownName}>
              <AlertBadge severity={priorityMap[wo.priority]} label={priorityLabels[wo.priority]} /> {wo.title}
            </span>
            <span className={styles.breakdownMeta}>
              {wo.clientName} · {wo.siteName} · {new Date(wo.scheduledDate).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
            </span>
          </div>
          <span className={`${styles.orderStatus} ${styles[`status-${wo.status}`]}`}>
            {statusLabels[wo.status]}
          </span>
        </div>
      ))}
      {orders.length === 0 && <p className={styles.emptyState}>Sin ordenes</p>}
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Ordenes de Trabajo</h1>
          <p className={styles.subtitle}>Bienvenido, {user?.name}. Tienes {pendingOrders.length + inProgressOrders.length} ordenes activas.</p>
        </div>
        <ExportButton label="Exportar" format="PDF" />
      </div>

      <div className={styles.statsGrid}>
        <div onClick={() => setDetail('pending')} className={styles.clickable}>
          <StatCard title="Pendientes" value={formatNumber(pendingOrders.length)} variant="warning" />
        </div>
        <div onClick={() => setDetail('in-progress')} className={styles.clickable}>
          <StatCard title="En Progreso" value={formatNumber(inProgressOrders.length)} variant="default" />
        </div>
        <div onClick={() => setDetail('completed')} className={styles.clickable}>
          <StatCard title="Completadas" value={formatNumber(completedOrders.length)} variant="success" />
        </div>
        <div onClick={() => setDetail('high-priority')} className={styles.clickable}>
          <StatCard title="Alta Prioridad" value={formatNumber(highPriorityOrders.length)} variant="danger" />
        </div>
      </div>

      <div className={styles.operationalGrid}>
        <div onClick={() => setDetail('by-type')} className={styles.clickable}>
          <Card>
            <h3 className={styles.opTitle}>Ordenes por Tipo</h3>
            <div className={styles.opList}>
              {Object.entries(byType).map(([type, count]) => (
                <div key={type} className={styles.opRow}>
                  <span className={styles.opLabel}>{typeIcons[type]} {typeLabels[type]}</span>
                  <span className={styles.opValue}>{count}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div onClick={() => setDetail('by-client')} className={styles.clickable}>
          <Card>
            <h3 className={styles.opTitle}>Ordenes por Cliente</h3>
            <div className={styles.opList}>
              {Object.entries(byClient).map(([name, data]) => (
                <div key={name} className={styles.opRow}>
                  <span className={styles.opLabel}>{name}</span>
                  <span className={styles.opValue}>{data.total} ({data.pending} pend.)</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div onClick={() => setDetail('schedule')} className={styles.clickable}>
          <Card>
            <h3 className={styles.opTitle}>Proximas Visitas</h3>
            <div className={styles.opList}>
              {upcoming.slice(0, 3).map((wo) => (
                <div key={wo.id} className={styles.opRow}>
                  <div className={styles.opLabel}>
                    <span className={styles.schedDate}>
                      {new Date(wo.scheduledDate).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                    </span>
                    <span className={styles.schedSite}>{wo.siteName}</span>
                  </div>
                  <AlertBadge severity={priorityMap[wo.priority]} />
                </div>
              ))}
              {upcoming.length === 0 && <p className={styles.emptyState}>Sin visitas programadas</p>}
            </div>
          </Card>
        </div>

        <Card>
          <h3 className={styles.opTitle}>Mi Perfil Tecnico</h3>
          <div className={styles.opList}>
            <div className={styles.opRow}>
              <span className={styles.opLabel}>Zona</span>
              <span className={styles.opValue}>{techProfile?.zone ?? '-'}</span>
            </div>
            <div className={styles.opRow}>
              <span className={styles.opLabel}>Especialidad</span>
              <span className={styles.opValue}>{techProfile?.speciality ?? '-'}</span>
            </div>
            <div className={styles.opRow}>
              <span className={styles.opLabel}>Contacto</span>
              <span className={styles.opValue}>{techProfile?.phone ?? '-'}</span>
            </div>
            <div className={styles.opRow}>
              <span className={styles.opLabel}>Estado</span>
              <StatusIndicator status="online" label="Disponible" />
            </div>
          </div>
        </Card>
      </div>

      <div className={styles.filterRow}>
        {([['all', 'Todas'], ['pending', 'Pendientes'], ['in-progress', 'En progreso'], ['completed', 'Completadas']] as const).map(([key, label]) => (
          <button
            key={key}
            className={`${styles.filterBtn} ${filter === key ? styles.filterActive : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.orderList}>
        {filtered.sort((a, b) => {
          const pOrder = { high: 0, medium: 1, low: 2 };
          const sOrder = { pending: 0, 'in-progress': 1, completed: 2 };
          return sOrder[a.status] - sOrder[b.status] || pOrder[a.priority] - pOrder[b.priority];
        }).map((wo) => (
          <Card key={wo.id}>
            <div className={styles.orderCard} onClick={() => setSelectedOrder(wo)}>
              <div className={styles.orderHeader}>
                <div className={styles.orderTitleRow}>
                  <AlertBadge severity={priorityMap[wo.priority]} />
                  <h3 className={styles.orderTitle}>{wo.title}</h3>
                </div>
                <span className={`${styles.orderStatus} ${styles[`status-${wo.status}`]}`}>
                  {statusLabels[wo.status]}
                </span>
              </div>
              <p className={styles.orderDesc}>{wo.description}</p>
              <div className={styles.orderMeta}>
                <span className={styles.orderType}>{typeIcons[wo.type]} {typeLabels[wo.type]}</span>
                <span className={styles.orderSite}>{wo.siteName}</span>
                <span className={styles.orderLocation}>{wo.siteLocation}</span>
                <span className={styles.orderDate}>
                  {new Date(wo.scheduledDate).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                </span>
              </div>
              <div className={styles.orderClient}>
                <span className={`${styles.siteTypeBadge} ${wo.siteType === 'telecom' ? styles.badgeTelecom : styles.badgeFishfarm}`}>
                  {wo.siteType === 'telecom' ? 'Telecom' : 'Piscifactoria'}
                </span>
                <span className={styles.clientName}>{wo.clientName}</span>
              </div>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <Card><p className={styles.emptyState}>No hay ordenes en esta categoria</p></Card>
        )}
      </div>

      {/* Detail modals for stat cards */}
      {detail && (
        <div className={styles.modalOverlay} onClick={() => setDetail(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            {detail === 'pending' && (
              <>
                <h3 className={styles.modalTitle}>Ordenes Pendientes</h3>
                <p className={styles.modalDesc}>{pendingOrders.length} ordenes esperando inicio</p>
                {renderOrderList(pendingOrders)}
              </>
            )}
            {detail === 'in-progress' && (
              <>
                <h3 className={styles.modalTitle}>Ordenes En Progreso</h3>
                <p className={styles.modalDesc}>{inProgressOrders.length} ordenes activas actualmente</p>
                {renderOrderList(inProgressOrders)}
              </>
            )}
            {detail === 'completed' && (
              <>
                <h3 className={styles.modalTitle}>Ordenes Completadas</h3>
                <p className={styles.modalDesc}>{completedOrders.length} ordenes finalizadas</p>
                {renderOrderList(completedOrders)}
              </>
            )}
            {detail === 'high-priority' && (
              <>
                <h3 className={styles.modalTitle}>Alta Prioridad</h3>
                <p className={styles.modalDesc}>{highPriorityOrders.length} ordenes urgentes sin completar</p>
                {renderOrderList(highPriorityOrders)}
              </>
            )}
            {detail === 'by-type' && (
              <>
                <h3 className={styles.modalTitle}>Ordenes por Tipo</h3>
                <p className={styles.modalDesc}>Desglose de todas las ordenes por tipo de trabajo</p>
                {(['installation', 'maintenance', 'repair'] as const).map((type) => {
                  const orders = myOrders.filter((wo) => wo.type === type);
                  if (orders.length === 0) return null;
                  return (
                    <div key={type}>
                      <h4 className={styles.breakdownSection}>{typeIcons[type]} {typeLabels[type]} ({orders.length})</h4>
                      {renderOrderList(orders)}
                    </div>
                  );
                })}
              </>
            )}
            {detail === 'by-client' && (
              <>
                <h3 className={styles.modalTitle}>Ordenes por Cliente</h3>
                <p className={styles.modalDesc}>Trabajo asignado por empresa</p>
                {Object.entries(byClient).map(([name, data]) => {
                  const orders = myOrders.filter((wo) => wo.clientName === name);
                  return (
                    <div key={name}>
                      <h4 className={styles.breakdownSection}>
                        <span className={`${styles.siteTypeBadge} ${data.siteType === 'telecom' ? styles.badgeTelecom : styles.badgeFishfarm}`}>
                          {data.siteType === 'telecom' ? 'Telecom' : 'Piscifactoria'}
                        </span>
                        {' '}{name} ({data.total})
                      </h4>
                      {renderOrderList(orders)}
                    </div>
                  );
                })}
              </>
            )}
            {detail === 'schedule' && (
              <>
                <h3 className={styles.modalTitle}>Agenda de Visitas</h3>
                <p className={styles.modalDesc}>Proximas visitas programadas</p>
                <div className={styles.breakdownList}>
                  {upcoming.map((wo) => (
                    <div key={wo.id} className={styles.breakdownRow} onClick={() => { setDetail(null); setSelectedOrder(wo); }}>
                      <div className={styles.breakdownInfo}>
                        <span className={styles.breakdownName}>
                          {new Date(wo.scheduledDate).toLocaleDateString('es-ES', { weekday: 'short', day: '2-digit', month: 'short' })} - {wo.title}
                        </span>
                        <span className={styles.breakdownMeta}>{wo.clientName} · {wo.siteName} · {wo.siteLocation}</span>
                      </div>
                      <AlertBadge severity={priorityMap[wo.priority]} />
                    </div>
                  ))}
                  {upcoming.length === 0 && <p className={styles.emptyState}>Sin visitas programadas</p>}
                </div>
              </>
            )}
            <div className={styles.modalActions}>
              <Button variant="secondary" onClick={() => setDetail(null)}>Cerrar</Button>
            </div>
          </div>
        </div>
      )}

      {/* Order detail modal */}
      {selectedOrder && (
        <div className={styles.modalOverlay} onClick={() => setSelectedOrder(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <AlertBadge severity={priorityMap[selectedOrder.priority]} label={priorityLabels[selectedOrder.priority]} />
              <span className={`${styles.orderStatus} ${styles[`status-${selectedOrder.status}`]}`}>
                {statusLabels[selectedOrder.status]}
              </span>
            </div>
            <h3 className={styles.modalTitle}>{selectedOrder.title}</h3>
            <p className={styles.modalDesc}>{selectedOrder.description}</p>

            <div className={styles.modalDetails}>
              <div className={styles.modalDetailRow}>
                <span className={styles.modalLabel}>Tipo</span>
                <span className={styles.modalValue}>{typeIcons[selectedOrder.type]} {typeLabels[selectedOrder.type]}</span>
              </div>
              <div className={styles.modalDetailRow}>
                <span className={styles.modalLabel}>Cliente</span>
                <span className={styles.modalValue}>{selectedOrder.clientName}</span>
              </div>
              <div className={styles.modalDetailRow}>
                <span className={styles.modalLabel}>Sitio</span>
                <span className={styles.modalValue}>{selectedOrder.siteName}</span>
              </div>
              <div className={styles.modalDetailRow}>
                <span className={styles.modalLabel}>Ubicacion</span>
                <span className={styles.modalValue}>{selectedOrder.siteLocation}</span>
              </div>
              <div className={styles.modalDetailRow}>
                <span className={styles.modalLabel}>Fecha programada</span>
                <span className={styles.modalValue}>
                  {new Date(selectedOrder.scheduledDate).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>
              <div className={styles.modalDetailRow}>
                <span className={styles.modalLabel}>Sector</span>
                <span className={`${styles.siteTypeBadge} ${selectedOrder.siteType === 'telecom' ? styles.badgeTelecom : styles.badgeFishfarm}`}>
                  {selectedOrder.siteType === 'telecom' ? 'Telecomunicaciones' : 'Piscifactoria'}
                </span>
              </div>
              <div className={styles.modalDetailRow}>
                <span className={styles.modalLabel}>Prioridad</span>
                <AlertBadge severity={priorityMap[selectedOrder.priority]} label={priorityLabels[selectedOrder.priority]} />
              </div>
            </div>

            <div className={styles.modalActions}>
              {selectedOrder.status === 'pending' && (
                <Button variant="primary" onClick={() => setSelectedOrder(null)}>Iniciar Trabajo</Button>
              )}
              {selectedOrder.status === 'in-progress' && (
                <Button variant="primary" onClick={() => setSelectedOrder(null)}>Marcar Completada</Button>
              )}
              <Button variant="secondary" onClick={() => setSelectedOrder(null)}>Cerrar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
