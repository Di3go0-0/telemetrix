import { useState } from 'react';
import { Card } from '../../../Components/Card';
import { StatCard } from '../../../Components/StatCard';
import { AlertBadge } from '../../../Components/AlertBadge';
import { StatusIndicator } from '../../../Components/StatusIndicator';
import { Button } from '../../../Components/Button';
import { mockTechnicians, mockWorkOrders } from '../../../Data';
import { formatNumber } from '../../../Utils';
import type { Technician, WorkOrder } from '../../../Types';
import styles from './TechnicianManagement.module.css';

const statusLabels: Record<string, string> = { pending: 'Pendiente', 'in-progress': 'En progreso', completed: 'Completada' };
const priorityMap: Record<string, 'critical' | 'warning' | 'info'> = { high: 'critical', medium: 'warning', low: 'info' };
const typeLabels: Record<string, string> = { installation: 'Instalacion', maintenance: 'Mantenimiento', repair: 'Reparacion' };

type Modal = 'new-tech' | 'assign' | null;
type DetailType = 'total' | 'active' | 'pending-wo' | 'completed-wo' | null;

export const TechnicianManagement = () => {
  const [techs, setTechs] = useState(mockTechnicians);
  const [allOrders] = useState(mockWorkOrders);
  const [modal, setModal] = useState<Modal>(null);
  const [detail, setDetail] = useState<DetailType>(null);
  const [selectedTech, setSelectedTech] = useState<Technician | null>(null);
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [techFilter, setTechFilter] = useState<string>('');
  const [clientFilter, setClientFilter] = useState<string>('');

  // Filtrado
  const orders = allOrders.filter((wo) => {
    if (techFilter && wo.assignedTechnicianId !== techFilter) return false;
    if (clientFilter && wo.clientName !== clientFilter) return false;
    if (sectorFilter === 'telecom' && wo.siteType !== 'telecom') return false;
    if (sectorFilter === 'fishfarm' && wo.siteType !== 'fishfarm') return false;
    return true;
  });
  const clients = [...new Set(allOrders.map((wo) => wo.clientName))];

  // New tech form
  const [newName, setNewName] = useState('');
  const [newZone, setNewZone] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newSpec, setNewSpec] = useState('Telecomunicaciones');

  // Assign form
  const [assignTech, setAssignTech] = useState('');
  const [assignTitle, setAssignTitle] = useState('');
  const [assignDesc, setAssignDesc] = useState('');
  const [assignType, setAssignType] = useState<'installation' | 'maintenance' | 'repair'>('maintenance');
  const [assignPriority, setAssignPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [assignSite, setAssignSite] = useState('');
  const [assignDate, setAssignDate] = useState('');
  const [success, setSuccess] = useState('');

  const pendingWO = orders.filter((wo) => wo.status === 'pending');
  const activeWO = orders.filter((wo) => wo.status === 'in-progress');
  const completedWO = orders.filter((wo) => wo.status === 'completed');

  const getOrdersForTech = (techId: string) => allOrders.filter((wo) => wo.assignedTechnicianId === techId);

  const handleCreateTech = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newZone.trim()) return;
    const newTech: Technician = { id: `tech-${String(techs.length + 1).padStart(3, '0')}`, name: newName, zone: newZone, phone: newPhone, speciality: newSpec };
    setTechs([...techs, newTech]);
    setNewName(''); setNewZone(''); setNewPhone(''); setNewSpec('Telecomunicaciones');
    setSuccess(`Tecnico "${newName}" creado exitosamente`);
    setModal(null);
    setTimeout(() => setSuccess(''), 4000);
  };

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignTech || !assignTitle.trim()) return;
    const tech = techs.find((t) => t.id === assignTech);
    setSuccess(`Orden "${assignTitle}" asignada a ${tech?.name ?? 'tecnico'}`);
    setAssignTech(''); setAssignTitle(''); setAssignDesc(''); setAssignSite(''); setAssignDate('');
    setModal(null);
    setTimeout(() => setSuccess(''), 4000);
  };

  const renderOrderList = (wo: WorkOrder[]) => (
    <div className={styles.breakdownList}>
      {wo.map((w) => (
        <div key={w.id} className={styles.breakdownRow}>
          <div className={styles.breakdownInfo}>
            <span className={styles.breakdownName}><AlertBadge severity={priorityMap[w.priority]} /> {w.title}</span>
            <span className={styles.breakdownMeta}>{w.clientName} · {w.siteName} · {techs.find((t) => t.id === w.assignedTechnicianId)?.name}</span>
          </div>
          <span className={`${styles.statusBadge} ${styles[`st-${w.status}`]}`}>{statusLabels[w.status]}</span>
        </div>
      ))}
      {wo.length === 0 && <p className={styles.emptyState}>Sin ordenes</p>}
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Gestion de Tecnicos</h1>
          <p className={styles.subtitle}>Administrar tecnicos y asignar ordenes de trabajo</p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="secondary" onClick={() => setModal('assign')}>Asignar Tarea</Button>
          <Button variant="primary" onClick={() => setModal('new-tech')}>+ Nuevo Tecnico</Button>
        </div>
      </div>

      {success && <p className={styles.successMsg}>{success}</p>}

      <div className={styles.adminFilters}>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Sector:</span>
          <div className={styles.filterRow}>
            {([['all', 'Todos'], ['telecom', 'Telecom'], ['fishfarm', 'Piscifactoria']] as const).map(([key, label]) => (
              <button key={key} className={`${styles.filterBtn} ${sectorFilter === key && !techFilter && !clientFilter ? styles.filterActive : ''}`} onClick={() => { setSectorFilter(key); setTechFilter(''); setClientFilter(''); }}>{label}</button>
            ))}
          </div>
        </div>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Tecnico:</span>
          <select className={styles.filterSelect} value={techFilter} onChange={(e) => setTechFilter(e.target.value)}>
            <option value="">Todos</option>
            {techs.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Cliente:</span>
          <select className={styles.filterSelect} value={clientFilter} onChange={(e) => setClientFilter(e.target.value)}>
            <option value="">Todos</option>
            {clients.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div onClick={() => setDetail('total')} className={styles.clickable}>
          <StatCard title="Tecnicos" value={formatNumber(techs.length)} variant="default" />
        </div>
        <div onClick={() => setDetail('active')} className={styles.clickable}>
          <StatCard title="Ordenes Activas" value={formatNumber(activeWO.length)} variant="default" />
        </div>
        <div onClick={() => setDetail('pending-wo')} className={styles.clickable}>
          <StatCard title="Pendientes" value={formatNumber(pendingWO.length)} variant="warning" />
        </div>
        <div onClick={() => setDetail('completed-wo')} className={styles.clickable}>
          <StatCard title="Completadas" value={formatNumber(completedWO.length)} variant="success" />
        </div>
      </div>

      <h2 className={styles.sectionTitle}>Equipo Tecnico</h2>
      <div className={styles.techGrid}>
        {techs.map((tech) => {
          const techOrders = getOrdersForTech(tech.id);
          const techPending = techOrders.filter((wo) => wo.status === 'pending').length;
          const techActive = techOrders.filter((wo) => wo.status === 'in-progress').length;
          return (
            <Card key={tech.id}>
              <div className={styles.techCard} onClick={() => setSelectedTech(tech)}>
                <div className={styles.techHeader}>
                  <div className={styles.techAvatar}>{tech.name.charAt(0)}</div>
                  <div>
                    <h3 className={styles.techName}>{tech.name}</h3>
                    <span className={styles.techSpec}>{tech.speciality}</span>
                  </div>
                  <StatusIndicator status={techActive > 0 ? 'degraded' : 'online'} label={techActive > 0 ? 'Ocupado' : 'Disponible'} />
                </div>
                <div className={styles.techMeta}>
                  <span>{tech.zone}</span>
                  <span>{tech.phone}</span>
                </div>
                <div className={styles.techStats}>
                  <span className={styles.techStat}>{techPending} pendientes</span>
                  <span className={styles.techStat}>{techActive} en progreso</span>
                  <span className={styles.techStat}>{techOrders.length} total</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <h2 className={styles.sectionTitle}>Todas las Ordenes ({orders.length})</h2>
      <div className={styles.orderList}>
        {orders.sort((a, b) => {
          const s = { pending: 0, 'in-progress': 1, completed: 2 };
          return s[a.status] - s[b.status];
        }).map((wo) => (
          <div key={wo.id} className={styles.orderRow}>
            <div className={styles.orderInfo}>
              <div className={styles.orderTop}>
                <AlertBadge severity={priorityMap[wo.priority]} />
                <span className={styles.orderTitle}>{wo.title}</span>
                <span className={`${styles.statusBadge} ${styles[`st-${wo.status}`]}`}>{statusLabels[wo.status]}</span>
              </div>
              <span className={styles.orderMeta}>
                {typeLabels[wo.type]} · {wo.clientName} · {wo.siteName} · {techs.find((t) => t.id === wo.assignedTechnicianId)?.name ?? 'Sin asignar'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Detail modals */}
      {detail && (
        <div className={styles.modalOverlay} onClick={() => setDetail(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            {detail === 'total' && (<><h3 className={styles.modalTitle}>Equipo Tecnico ({techs.length})</h3><div className={styles.breakdownList}>{techs.map((t) => (<div key={t.id} className={styles.breakdownRow}><div className={styles.breakdownInfo}><span className={styles.breakdownName}>{t.name}</span><span className={styles.breakdownMeta}>{t.speciality} · {t.zone} · {t.phone}</span></div><StatusIndicator status={getOrdersForTech(t.id).some((wo) => wo.status === 'in-progress') ? 'degraded' : 'online'} /></div>))}</div></>)}
            {detail === 'active' && (<><h3 className={styles.modalTitle}>Ordenes Activas</h3>{renderOrderList(activeWO)}</>)}
            {detail === 'pending-wo' && (<><h3 className={styles.modalTitle}>Ordenes Pendientes</h3>{renderOrderList(pendingWO)}</>)}
            {detail === 'completed-wo' && (<><h3 className={styles.modalTitle}>Ordenes Completadas</h3>{renderOrderList(completedWO)}</>)}
            <div className={styles.modalActions}><Button variant="secondary" onClick={() => setDetail(null)}>Cerrar</Button></div>
          </div>
        </div>
      )}

      {/* Tech detail modal */}
      {selectedTech && (
        <div className={styles.modalOverlay} onClick={() => setSelectedTech(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>{selectedTech.name}</h3>
            <div className={styles.detailGrid}>
              <div className={styles.detailRow}><span className={styles.detailLabel}>Zona</span><span>{selectedTech.zone}</span></div>
              <div className={styles.detailRow}><span className={styles.detailLabel}>Especialidad</span><span>{selectedTech.speciality}</span></div>
              <div className={styles.detailRow}><span className={styles.detailLabel}>Telefono</span><span>{selectedTech.phone}</span></div>
            </div>
            <h4 className={styles.subsectionTitle}>Ordenes asignadas</h4>
            {renderOrderList(getOrdersForTech(selectedTech.id))}
            <div className={styles.modalActions}><Button variant="secondary" onClick={() => setSelectedTech(null)}>Cerrar</Button></div>
          </div>
        </div>
      )}

      {/* New tech modal */}
      {modal === 'new-tech' && (
        <div className={styles.modalOverlay} onClick={() => setModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>Nuevo Tecnico</h3>
            <form className={styles.form} onSubmit={handleCreateTech}>
              <div className={styles.field}><label className={styles.label}>Nombre</label><input className={styles.input} value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Nombre completo" /></div>
              <div className={styles.field}><label className={styles.label}>Zona</label><input className={styles.input} value={newZone} onChange={(e) => setNewZone(e.target.value)} placeholder="Ej: Region Norte" /></div>
              <div className={styles.field}><label className={styles.label}>Telefono</label><input className={styles.input} value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="+57 300 000 0000" /></div>
              <div className={styles.field}><label className={styles.label}>Especialidad</label><select className={styles.select} value={newSpec} onChange={(e) => setNewSpec(e.target.value)}><option>Telecomunicaciones</option><option>Piscifactorias</option><option>General</option></select></div>
              <div className={styles.formActions}><Button variant="secondary" onClick={() => setModal(null)}>Cancelar</Button><Button type="submit" variant="primary">Crear</Button></div>
            </form>
          </div>
        </div>
      )}

      {/* Assign task modal */}
      {modal === 'assign' && (
        <div className={styles.modalOverlay} onClick={() => setModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>Asignar Orden de Trabajo</h3>
            <form className={styles.form} onSubmit={handleAssign}>
              <div className={styles.field}><label className={styles.label}>Tecnico</label><select className={styles.select} value={assignTech} onChange={(e) => setAssignTech(e.target.value)}><option value="">Seleccionar...</option>{techs.map((t) => (<option key={t.id} value={t.id}>{t.name} ({t.speciality})</option>))}</select></div>
              <div className={styles.field}><label className={styles.label}>Titulo</label><input className={styles.input} value={assignTitle} onChange={(e) => setAssignTitle(e.target.value)} placeholder="Titulo de la orden" /></div>
              <div className={styles.field}><label className={styles.label}>Descripcion</label><input className={styles.input} value={assignDesc} onChange={(e) => setAssignDesc(e.target.value)} placeholder="Detalle del trabajo" /></div>
              <div className={styles.fieldRow}>
                <div className={styles.field}><label className={styles.label}>Tipo</label><select className={styles.select} value={assignType} onChange={(e) => setAssignType(e.target.value as 'installation' | 'maintenance' | 'repair')}><option value="installation">Instalacion</option><option value="maintenance">Mantenimiento</option><option value="repair">Reparacion</option></select></div>
                <div className={styles.field}><label className={styles.label}>Prioridad</label><select className={styles.select} value={assignPriority} onChange={(e) => setAssignPriority(e.target.value as 'high' | 'medium' | 'low')}><option value="high">Alta</option><option value="medium">Media</option><option value="low">Baja</option></select></div>
              </div>
              <div className={styles.fieldRow}>
                <div className={styles.field}><label className={styles.label}>Sitio</label><input className={styles.input} value={assignSite} onChange={(e) => setAssignSite(e.target.value)} placeholder="Nombre del sitio" /></div>
                <div className={styles.field}><label className={styles.label}>Fecha</label><input className={styles.input} type="date" value={assignDate} onChange={(e) => setAssignDate(e.target.value)} /></div>
              </div>
              <div className={styles.formActions}><Button variant="secondary" onClick={() => setModal(null)}>Cancelar</Button><Button type="submit" variant="primary">Asignar</Button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
