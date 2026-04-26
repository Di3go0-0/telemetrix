import { useState } from 'react';
import { Card } from '../../Components/Card';
import { Button } from '../../Components/Button';
import { useAuth } from '../../Contexts/Auth';
import { mockClients } from '../../Data';
import { formatCurrency, formatDate } from '../../Utils';
import styles from './Subscription.module.css';

export const Subscription = () => {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState<string | null>(null);

  if (!user) return null;

  const client = mockClients.find((c) => c.name === user.company);

  if (!client) {
    return (
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>Mi Suscripcion</h1>
        <Card>
          <p className={styles.noData}>No se encontro informacion de suscripcion para tu cuenta.</p>
        </Card>
      </div>
    );
  }

  const sub = client.subscription;
  const daysLeft = Math.max(0, Math.ceil((new Date(sub.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  const isExpiringSoon = daysLeft <= 30 && daysLeft > 0;
  const isNormal = sub.plan === 'normal';
  const isPremium = sub.plan === 'premium';

  const premiumPrice = sub.type === 'telecom' ? 5200000 : 4500000;
  const normalPrice = sub.type === 'telecom' ? 2800000 : 1500000;

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Mi Suscripcion</h1>

      <div className={styles.grid}>
        <Card>
          <div className={styles.planHeader}>
            <div>
              <span className={`${styles.planBadge} ${isPremium ? styles.planPremium : styles.planNormal}`}>
                {sub.plan.charAt(0).toUpperCase() + sub.plan.slice(1)}
              </span>
              <h2 className={styles.planPrice}>{formatCurrency(sub.monthlyPrice)}<span className={styles.perMonth}>/mes</span></h2>
            </div>
            <span className={`${styles.statusBadge} ${sub.status === 'active' ? styles.statusActive : sub.status === 'trial' ? styles.statusTrial : styles.statusExpired}`}>
              {sub.status === 'active' ? 'Activa' : sub.status === 'trial' ? 'Prueba' : 'Expirada'}
            </span>
          </div>

          <div className={styles.details}>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Tipo de servicio</span>
              <span className={styles.detailValue}>{sub.type === 'telecom' ? 'Telecomunicaciones' : 'Piscifactoria'}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Fecha de inicio</span>
              <span className={styles.detailValue}>{formatDate(sub.startDate)}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Fecha de vencimiento</span>
              <span className={styles.detailValue}>
                {formatDate(sub.endDate)}
                {isExpiringSoon && <span className={styles.expiring}> ({daysLeft} dias restantes)</span>}
              </span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Costo anual</span>
              <span className={styles.detailValue}>{formatCurrency(sub.monthlyPrice * 12)}</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className={styles.cardTitle}>Tu plan incluye</h3>
          <ul className={styles.featureList}>
            <li className={styles.feature}>Monitoreo en tiempo real 24/7</li>
            <li className={styles.feature}>Alertas y notificaciones</li>
            <li className={styles.feature}>Dashboard personalizado</li>
            <li className={styles.feature}>Historial de datos 30 dias</li>
            {isPremium && sub.type === 'fishfarm' && (
              <>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Reportes AI mensuales</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Predicciones inteligentes</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Recomendaciones de optimizacion</li>
              </>
            )}
            {isPremium && sub.type === 'telecom' && (
              <>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Alertas prioritarias</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Soporte 24/7</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Monitoreo estructural avanzado</li>
              </>
            )}
          </ul>

          {isNormal && (
            <div className={styles.upgradeCta}>
              <p className={styles.upgradeText}>
                Actualiza a Premium por {formatCurrency(premiumPrice)}/mes
                {sub.type === 'fishfarm' ? ' y accede a reportes AI con recomendaciones' : ' y obtiene soporte 24/7 y alertas prioritarias'}
              </p>
              <Button variant="primary" onClick={() => setShowModal('upgrade')}>
                Upgrade a Premium
              </Button>
            </div>
          )}
        </Card>
      </div>

      <Card>
        <h3 className={styles.cardTitle}>Acciones</h3>
        <div className={styles.actions}>
          {isNormal && (
            <Button variant="primary" onClick={() => setShowModal('upgrade')}>
              Upgrade a Premium
            </Button>
          )}
          {isPremium && (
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

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            {showModal === 'upgrade' && (
              <>
                <h3 className={styles.modalTitle}>Upgrade a Premium</h3>
                <p className={styles.modalText}>
                  Tu nuevo plan tendra un costo de <strong>{formatCurrency(premiumPrice)}/mes</strong>.
                </p>
                <p className={styles.modalDetail}>
                  {sub.type === 'fishfarm'
                    ? 'Incluye: Reportes AI mensuales, predicciones inteligentes y recomendaciones de optimizacion de recursos.'
                    : 'Incluye: Alertas prioritarias, soporte tecnico 24/7 y monitoreo estructural avanzado.'}
                </p>
              </>
            )}
            {showModal === 'downgrade' && (
              <>
                <h3 className={styles.modalTitle}>Cambiar a Plan Normal</h3>
                <p className={styles.modalText}>
                  Tu nuevo plan tendra un costo de <strong>{formatCurrency(normalPrice)}/mes</strong>.
                </p>
                <p className={styles.modalWarning}>
                  {sub.type === 'fishfarm'
                    ? 'Perderas acceso a reportes AI, predicciones y recomendaciones de optimizacion.'
                    : 'Perderas acceso a alertas prioritarias y soporte 24/7.'}
                </p>
              </>
            )}
            {showModal === 'renew' && (
              <>
                <h3 className={styles.modalTitle}>Renovar Suscripcion</h3>
                <p className={styles.modalText}>
                  Renovar por 12 meses adicionales al precio actual de <strong>{formatCurrency(sub.monthlyPrice)}/mes</strong>.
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
                  El servicio permanecera activo hasta el <strong>{formatDate(sub.endDate)}</strong>.
                </p>
                <p className={styles.modalWarning}>
                  Al finalizar el periodo perderas acceso a toda la plataforma de monitoreo.
                </p>
              </>
            )}
            <div className={styles.modalActions}>
              <Button variant="secondary" onClick={() => setShowModal(null)}>Cancelar</Button>
              <Button variant={showModal === 'cancel' ? 'danger' : 'primary'} onClick={() => setShowModal(null)}>Confirmar</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
