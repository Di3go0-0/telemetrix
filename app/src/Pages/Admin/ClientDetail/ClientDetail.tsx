import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { Card } from '../../../Components/Card';
import { Button } from '../../../Components/Button';
import { TelecomPreview } from '../../../Components/MonitorPreview';
import { FishFarmPreview } from '../../../Components/MonitorPreview';
import { mockClients, mockTelecomTowers, mockFishFarm } from '../../../Data';
import { formatCurrency, formatDate } from '../../../Utils';
import styles from './ClientDetail.module.css';

export const ClientDetail = () => {
  const { id } = useParams<{ id: string }>();
  const client = mockClients.find((c) => c.id === id);
  const [showModal, setShowModal] = useState<string | null>(null);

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
        <h3 className={styles.cardTitle}>Gestionar Suscripcion</h3>
        <div className={styles.actions}>
          {sub.plan === 'normal' && (
            <Button variant="primary" onClick={() => setShowModal('upgrade')}>
              Upgrade a Premium
            </Button>
          )}
          {sub.plan === 'premium' && (
            <Button variant="secondary" onClick={() => setShowModal('downgrade')}>
              Cambiar a Normal
            </Button>
          )}
          <Button variant="secondary" onClick={() => setShowModal('renew')}>
            Renovar Suscripcion
          </Button>
          <Button variant="danger" onClick={() => setShowModal('cancel')}>
            Cancelar Suscripcion
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className={styles.cardTitle}>Monitoreo en Tiempo Real</h3>
        {client.type === 'telecom' && mockTelecomTowers.map((tower) => (
          <TelecomPreview key={tower.id} tower={tower} />
        ))}
        {client.type === 'fishfarm' && (
          <FishFarmPreview farm={mockFishFarm} />
        )}
      </Card>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            {showModal === 'upgrade' && (
              <>
                <h3 className={styles.modalTitle}>Upgrade a Premium</h3>
                <p className={styles.modalText}>
                  Cambiar el plan de <strong>{client.name}</strong> de Normal a Premium.
                  El nuevo precio mensual sera de <strong>{formatCurrency(sub.type === 'telecom' ? 5200000 : 4500000)}</strong>.
                </p>
                <p className={styles.modalDetail}>
                  Incluye: Monitoreo avanzado{sub.type === 'fishfarm' ? ', reportes AI mensuales, predicciones y recomendaciones' : ', alertas prioritarias, soporte 24/7'}
                </p>
              </>
            )}
            {showModal === 'downgrade' && (
              <>
                <h3 className={styles.modalTitle}>Cambiar a Plan Normal</h3>
                <p className={styles.modalText}>
                  Cambiar el plan de <strong>{client.name}</strong> de Premium a Normal.
                  El nuevo precio mensual sera de <strong>{formatCurrency(sub.type === 'telecom' ? 2800000 : 1500000)}</strong>.
                </p>
                <p className={styles.modalDetail}>
                  {sub.type === 'fishfarm' ? 'Se perdera acceso a reportes AI, predicciones y recomendaciones.' : 'Se perdera acceso a alertas prioritarias y soporte 24/7.'}
                </p>
              </>
            )}
            {showModal === 'renew' && (
              <>
                <h3 className={styles.modalTitle}>Renovar Suscripcion</h3>
                <p className={styles.modalText}>
                  Renovar la suscripcion de <strong>{client.name}</strong> por 12 meses adicionales
                  al precio actual de <strong>{formatCurrency(sub.monthlyPrice)}/mes</strong>.
                </p>
                <p className={styles.modalDetail}>
                  Total anual: <strong>{formatCurrency(sub.monthlyPrice * 12)}</strong>
                </p>
              </>
            )}
            {showModal === 'cancel' && (
              <>
                <h3 className={styles.modalTitle}>Cancelar Suscripcion</h3>
                <p className={styles.modalText}>
                  Cancelar la suscripcion de <strong>{client.name}</strong>.
                  El servicio permanecera activo hasta el <strong>{formatDate(sub.endDate)}</strong>.
                </p>
                <p className={styles.modalWarning}>
                  Esta accion no se puede deshacer. El cliente perdera acceso a la plataforma al finalizar el periodo.
                </p>
              </>
            )}
            <div className={styles.modalActions}>
              <Button variant="secondary" onClick={() => setShowModal(null)}>
                Cancelar
              </Button>
              <Button
                variant={showModal === 'cancel' ? 'danger' : 'primary'}
                onClick={() => setShowModal(null)}
              >
                Confirmar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
