import { useState } from 'react';
import { DataTable } from '../../../Components/DataTable';
import { mockMaintenanceEvents } from '../../../Data';
import { formatDate } from '../../../Utils';
import type { MaintenanceEvent } from '../../../Types';
import styles from './Maintenance.module.css';

type StatusFilter = 'all' | 'scheduled' | 'in-progress' | 'completed' | 'cancelled';

const typeClass = (type: string) => {
  const map: Record<string, string> = {
    preventive: styles.typePreventive,
    corrective: styles.typeCorrective,
    emergency: styles.typeEmergency,
  };
  return map[type] ?? '';
};

const statusBadgeClass = (status: string) => {
  const map: Record<string, string> = {
    scheduled: styles.statusScheduled,
    'in-progress': styles.statusInProgress,
    completed: styles.statusCompleted,
    cancelled: styles.statusCancelled,
  };
  return map[status] ?? '';
};

const categoryLabels: Record<string, string> = {
  ambiente: 'Ambiente',
  energia: 'Energia',
  estructura: 'Estructura',
  seguridad: 'Seguridad',
  equipos: 'Equipos',
  general: 'General',
};

const statusLabels: Record<string, string> = {
  scheduled: 'Programado',
  'in-progress': 'En progreso',
  completed: 'Completado',
  cancelled: 'Cancelado',
};

const typeLabels: Record<string, string> = {
  preventive: 'Preventivo',
  corrective: 'Correctivo',
  emergency: 'Emergencia',
};

const columns = [
  {
    key: 'towerName' as const,
    header: 'Torre / Sitio',
    sortable: true,
  },
  {
    key: 'category' as const,
    header: 'Categoria',
    render: (val: MaintenanceEvent['category']) => (
      <span className={styles.categoryBadge}>{categoryLabels[val] ?? val}</span>
    ),
  },
  {
    key: 'type' as const,
    header: 'Tipo',
    render: (val: MaintenanceEvent['type']) => (
      <span className={`${styles.typeBadge} ${typeClass(val)}`}>
        {typeLabels[val] ?? val}
      </span>
    ),
  },
  {
    key: 'status' as const,
    header: 'Estado',
    render: (val: MaintenanceEvent['status']) => (
      <span className={`${styles.statusBadge} ${statusBadgeClass(val)}`}>
        {statusLabels[val] ?? val}
      </span>
    ),
  },
  {
    key: 'scheduledDate' as const,
    header: 'Fecha',
    sortable: true,
    render: (val: string) => formatDate(val),
  },
  {
    key: 'technician' as const,
    header: 'Tecnico',
  },
  {
    key: 'description' as const,
    header: 'Descripcion',
    render: (val: string) => (
      <span className={styles.description} title={val}>
        {val.length > 50 ? `${val.slice(0, 50)}...` : val}
      </span>
    ),
  },
];

export const Maintenance = () => {
  const [filter, setFilter] = useState<StatusFilter>('all');

  const filtered = filter === 'all'
    ? mockMaintenanceEvents
    : mockMaintenanceEvents.filter((e) => e.status === filter);

  const counts = {
    all: mockMaintenanceEvents.length,
    scheduled: mockMaintenanceEvents.filter((e) => e.status === 'scheduled').length,
    'in-progress': mockMaintenanceEvents.filter((e) => e.status === 'in-progress').length,
    completed: mockMaintenanceEvents.filter((e) => e.status === 'completed').length,
    cancelled: mockMaintenanceEvents.filter((e) => e.status === 'cancelled').length,
  };

  const filters: { key: StatusFilter; label: string }[] = [
    { key: 'all', label: 'Todos' },
    { key: 'scheduled', label: 'Programados' },
    { key: 'in-progress', label: 'En progreso' },
    { key: 'completed', label: 'Completados' },
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Mantenimiento</h1>

      <div className={styles.filters}>
        {filters.map((f) => (
          <button
            key={f.key}
            className={`${styles.filterBtn} ${filter === f.key ? styles.filterActive : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <span className={styles.filterCount}>{counts[f.key]}</span>
          </button>
        ))}
      </div>

      <DataTable
        data={filtered}
        columns={columns}
      />
    </div>
  );
};
