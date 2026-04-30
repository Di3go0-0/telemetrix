import { useNavigate } from 'react-router';
import { DataTable } from '../../../Components/DataTable';
import { mockClients } from '../../../Data';
import { formatCurrency, formatTierName } from '../../../Utils';
import type { Client } from '../../../Types';
import styles from './ClientsList.module.css';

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
    render: (_val: string, row: Client) => (
      <span className={`${styles.planBadge} ${hasAddons(row) ? styles.planPremium : styles.planNormal}`}>
        {formatTierName(row.aiAddon, row.maintenanceAddon, row.storageAddon, row.platformSupportAddon)}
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

export const ClientsList = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Clientes</h1>
      <DataTable
        data={mockClients}
        columns={columns}
        onRowClick={(client: Client) => navigate(`/app/admin/clients/${client.id}`)}
      />
    </div>
  );
};
