import { useParams, Link } from 'react-router';
import { Card } from '../../../Components/Card';
import { TelecomPreview } from '../../../Components/MonitorPreview';
import { FishFarmPreview } from '../../../Components/MonitorPreview';
import { mockClients, mockTelecomTowers, mockFishFarm } from '../../../Data';
import { formatCurrency, formatDate } from '../../../Utils';
import styles from './ClientDetail.module.css';

export const ClientDetail = () => {
  const { id } = useParams<{ id: string }>();
  const client = mockClients.find((c) => c.id === id);

  if (!client) {
    return (
      <div className={styles.notFound}>
        <h2>Cliente no encontrado</h2>
        <Link to="/admin/clients">Volver a clientes</Link>
      </div>
    );
  }

  const sub = client.subscription;
  const daysLeft = Math.max(0, Math.ceil((new Date(sub.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  const isExpiringSoon = daysLeft <= 30 && daysLeft > 0;

  return (
    <div className={styles.detail}>
      <div className={styles.breadcrumb}>
        <Link to="/admin">Panel Admin</Link>
        <span className={styles.separator}>/</span>
        <Link to="/admin/clients">Clientes</Link>
        <span className={styles.separator}>/</span>
        <span>{client.name}</span>
      </div>

      <h1 className={styles.pageTitle}>{client.name}</h1>

      <div className={styles.grid}>
        <Card>
          <h3 className={styles.cardTitle}>Informacion General</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Tipo</span>
              <span className={styles.infoValue}>
                {client.type === 'telecom' ? 'Telecomunicaciones' : 'Piscifactoria'}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              <span className={styles.infoValue}>{client.contactEmail}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Estado</span>
              <span className={`${styles.statusBadge} ${styles[client.status]}`}>
                {client.status === 'active' ? 'Activo' : client.status === 'churning' ? 'En riesgo' : 'Inactivo'}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Revenue Anual</span>
              <span className={styles.infoValue}>{formatCurrency(client.revenue)}</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className={styles.cardTitle}>Suscripcion</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Plan</span>
              <span className={`${styles.planBadge} ${styles[`plan${sub.plan.charAt(0).toUpperCase() + sub.plan.slice(1)}`]}`}>
                {sub.plan.charAt(0).toUpperCase() + sub.plan.slice(1)}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Precio Mensual</span>
              <span className={styles.infoValue}>{formatCurrency(sub.monthlyPrice)}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Inicio</span>
              <span className={styles.infoValue}>{formatDate(sub.startDate)}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Fin</span>
              <span className={styles.infoValue}>
                {formatDate(sub.endDate)}
                {isExpiringSoon && <span className={styles.expiringTag}> ({daysLeft} dias)</span>}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Estado</span>
              <span className={`${styles.statusBadge} ${sub.status === 'active' ? styles.active : sub.status === 'trial' ? styles.churning : styles.inactive}`}>
                {sub.status === 'active' ? 'Activa' : sub.status === 'trial' ? 'Prueba' : 'Expirada'}
              </span>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className={styles.cardTitle}>Monitoreo en Tiempo Real</h3>
        {client.type === 'telecom' && mockTelecomTowers.map((tower) => (
          <TelecomPreview key={tower.id} tower={tower} />
        ))}
        {client.type === 'fishfarm' && (
          <FishFarmPreview farm={mockFishFarm} />
        )}
      </Card>
    </div>
  );
};
