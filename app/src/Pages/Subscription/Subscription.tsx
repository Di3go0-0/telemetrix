import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../../Components/Card';
import { Button } from '../../Components/Button';
import { useAuth } from '../../Contexts/Auth';
import { mockClients, mockTelecomTowers, mockFishFarm, PRICING, calculateMonthlyPrice, calculateInstallationMonthly, calculateStorageMonthly, getInstallationDiscount, WARRANTY_INFO } from '../../Data';
import { formatCurrency, formatDate } from '../../Utils';
import styles from './Subscription.module.css';

export const Subscription = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState<string | null>(null);

  if (!user) return null;

  const client = mockClients.find((c) => c.name === user.company);

  if (!client) {
    return (
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>Mi Plan</h1>
        <Card>
          <p className={styles.noData}>No se encontro informacion de suscripcion para tu cuenta.</p>
        </Card>
      </div>
    );
  }

  const sub = client.subscription;
  const daysLeft = Math.max(0, Math.ceil((new Date(sub.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  const isExpiringSoon = daysLeft <= 30 && daysLeft > 0;

  const { aiAddon, maintenanceAddon, platformSupportAddon, storageAddon, infraCount, installations, withDevices } = client;

  // Calcular si esta en año 1 (pagando instalacion)
  const startDate = new Date(sub.startDate);
  const monthsSinceStart = Math.floor((Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
  const isFirstYear = monthsSinceStart < 12;
  const installmentMonthly = isFirstYear ? calculateInstallationMonthly(installations, withDevices) : 0;
  const discount = getInstallationDiscount(installations);

  const isTelecom = sub.type === 'telecom';
  const currentSites = isTelecom
    ? mockTelecomTowers.map((t) => t.name)
    : mockFishFarm.ponds.map((p) => p.name);
  const siteLabel = isTelecom ? 'torres' : 'estanques';
  const monthlyPlatform = calculateMonthlyPrice(aiAddon, maintenanceAddon, platformSupportAddon);
  const monthlyStorage = storageAddon ? calculateStorageMonthly(infraCount) : 0;
  const totalMonthly = monthlyPlatform + monthlyStorage;

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Mi Plan</h1>

      <div className={styles.grid}>
        <Card>
          <div className={styles.planHeader}>
            <div>
              <div style={{ display: 'flex', gap: 'var(--space-xs)', marginBottom: 'var(--space-sm)', flexWrap: 'wrap' }}>
                <span className={`${styles.planBadge} ${styles.planNormal}`}>Base</span>
                {aiAddon && <span className={`${styles.planBadge} ${styles.planPremium}`}>AI</span>}
                {maintenanceAddon && <span className={`${styles.planBadge} ${styles.planPremium}`}>Mantenimiento</span>}
                {storageAddon && <span className={`${styles.planBadge} ${styles.planPremium}`}>Almacenamiento</span>}
                {platformSupportAddon && <span className={`${styles.planBadge} ${styles.planPremium}`}>Soporte</span>}
              </div>
              <h2 className={styles.planPrice}>
                {formatCurrency(totalMonthly + installmentMonthly)}
                <span className={styles.perMonth}>/mes</span>
              </h2>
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
              <span className={styles.detailLabel}>Plan</span>
              <span className={styles.detailValue}>Base{aiAddon ? ' + AI' : ''}{maintenanceAddon ? ' + Mantenimiento' : ''}{storageAddon ? ' + Almacenamiento' : ''}{platformSupportAddon ? ' + Soporte' : ''}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Instalaciones</span>
              <span className={styles.detailValue}>{installations} ({withDevices ? 'con dispositivos' : 'sin dispositivos'})</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Plataforma</span>
              <span className={styles.detailValue}>{formatCurrency(PRICING.platformMonthly)}/mes (precio fijo)</span>
            </div>
            {aiAddon && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Add-on AI</span>
                <span className={styles.detailValue}>+{formatCurrency(PRICING.aiMonthly)}/mes</span>
              </div>
            )}
            {maintenanceAddon && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Add-on Mantenimiento</span>
                <span className={styles.detailValue}>+{formatCurrency(PRICING.maintenanceMonthly)}/mes + equipos</span>
              </div>
            )}
            {storageAddon && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Add-on Almacenamiento ({infraCount} infra)</span>
                <span className={styles.detailValue}>+{formatCurrency(monthlyStorage)}/mes</span>
              </div>
            )}
            {platformSupportAddon && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Add-on Soporte Plataforma</span>
                <span className={styles.detailValue}>+{formatCurrency(PRICING.platformSupportMonthly)}/mes</span>
              </div>
            )}
            {isFirstYear && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Cuota instalacion (año 1){discount > 0 ? ` - ${discount * 100}% dto.` : ''}</span>
                <span className={`${styles.detailValue} ${styles.expiring}`}>{formatCurrency(installmentMonthly)}/mes</span>
              </div>
            )}
            {!isFirstYear && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Instalacion</span>
                <span className={styles.detailValue} style={{ color: 'var(--color-success)' }}>Pagada</span>
              </div>
            )}
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Fechas</span>
              <span className={styles.detailValue}>
                {formatDate(sub.startDate)} - {formatDate(sub.endDate)}
                {isExpiringSoon && <span className={styles.expiring}> ({daysLeft} dias)</span>}
              </span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className={styles.cardTitle}>Tu plan incluye</h3>
          <ul className={styles.featureList}>
            <li className={styles.feature}>Instalacion de dispositivos en infraestructura</li>
            <li className={styles.feature}>Plataforma de monitoreo 24/7</li>
            <li className={styles.feature}>Alertas y notificaciones</li>
            <li className={styles.feature}>Dashboard personalizado</li>
            <li className={styles.feature}>Soporte tecnico de dispositivos IoT (segun garantia)</li>
            {aiAddon && (
              <>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Reportes AI mensuales</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Predicciones inteligentes</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Recomendaciones de optimizacion</li>
              </>
            )}
            {maintenanceAddon && (
              <>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Mantenimiento preventivo de instalaciones</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Tecnicos para {isTelecom ? 'antenas' : 'estanques'}</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Mano de obra incluida</li>
              </>
            )}
            {storageAddon && (
              <>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Almacenamiento de datos historicos</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Cobro por infraestructura ({infraCount})</li>
              </>
            )}
            {platformSupportAddon && (
              <>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Soporte continuo de plataforma</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Actualizaciones y mejoras del sistema</li>
              </>
            )}
          </ul>

          {!aiAddon && (
            <div className={styles.upgradeCta}>
              <p className={styles.upgradeText}>
                Agrega AI por +{formatCurrency(PRICING.aiMonthly)}/mes - reportes inteligentes, predicciones y recomendaciones
              </p>
              <Button variant="primary" onClick={() => setShowModal('add-ai')}>Agregar AI</Button>
            </div>
          )}
          {!maintenanceAddon && (
            <div className={styles.upgradeCta}>
              <p className={styles.upgradeText}>
                Agrega Mantenimiento por +{formatCurrency(PRICING.maintenanceMonthly)}/mes - mantenimiento preventivo antes de fallas, mano de obra incluida
              </p>
              <Button variant="primary" onClick={() => setShowModal('add-maintenance')}>Agregar Mantenimiento</Button>
            </div>
          )}
          {!storageAddon && (
            <div className={styles.upgradeCta}>
              <p className={styles.upgradeText}>
                Agrega Almacenamiento por +{formatCurrency(PRICING.storagePerInfra)}/infraestructura/mes - datos historicos completos
              </p>
              <Button variant="primary" onClick={() => setShowModal('add-storage')}>Agregar Almacenamiento</Button>
            </div>
          )}
          {!platformSupportAddon && (
            <div className={styles.upgradeCta}>
              <p className={styles.upgradeText}>
                Agrega Soporte de Plataforma por +{formatCurrency(PRICING.platformSupportMonthly)}/mes - soporte continuo y actualizaciones (se activa 6 meses despues de instalacion)
              </p>
              <Button variant="primary" onClick={() => setShowModal('add-support')}>Agregar Soporte</Button>
            </div>
          )}
        </Card>
      </div>

      <Card>
        <div className={styles.upgradeCta} onClick={() => navigate('/app/maintenance-log')} style={{ cursor: 'pointer' }}>
          <div>
            <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, marginBottom: 'var(--space-xs)' }}>Facturacion</h3>
            <p className={styles.upgradeText}>Ver facturas mensuales, desglose de plataforma{maintenanceAddon ? ', equipos reemplazados' : ''} y estado de pagos</p>
          </div>
          <span style={{ fontSize: 'var(--text-2xl)', color: 'var(--color-accent)' }}>&rarr;</span>
        </div>
      </Card>

      <Card>
        <h3 className={styles.cardTitle}>Infraestructura Monitoreada ({currentSites.length} {siteLabel})</h3>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: 'var(--space-sm)' }}>
          El precio de la plataforma es fijo sin importar la cantidad de {siteLabel}.
          {storageAddon ? ` El almacenamiento se cobra por cada ${isTelecom ? 'torre' : 'estanque'} (${formatCurrency(PRICING.storagePerInfra)}/infra/mes).` : ''}
        </p>
        <div className={styles.sitesList}>
          {currentSites.map((name) => (
            <div key={name} className={styles.siteItem}>
              <span className={styles.siteDot} />
              <span className={styles.siteName}>{name}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className={styles.cardTitle}>Garantias</h3>
        <div className={styles.details}>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Responsabilidad del cliente</span>
            <span className={styles.detailValue}>{WARRANTY_INFO.clientResponsibility}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Responsabilidad de la empresa</span>
            <span className={styles.detailValue}>{WARRANTY_INFO.companyResponsibility}</span>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className={styles.cardTitle}>Acciones</h3>
        <div className={styles.actions}>
          {!aiAddon && (
            <Button variant="primary" onClick={() => setShowModal('add-ai')}>Agregar AI</Button>
          )}
          {!maintenanceAddon && (
            <Button variant="primary" onClick={() => setShowModal('add-maintenance')}>Agregar Mantenimiento</Button>
          )}
          {aiAddon && (
            <Button variant="secondary" onClick={() => setShowModal('remove-ai')}>Quitar AI</Button>
          )}
          {maintenanceAddon && (
            <Button variant="secondary" onClick={() => setShowModal('remove-maintenance')}>Quitar Mantenimiento</Button>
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
            {showModal === 'add-ai' && (
              <>
                <h3 className={styles.modalTitle}>Agregar Add-on AI</h3>
                <p className={styles.modalText}>
                  Costo adicional: <strong>+{formatCurrency(PRICING.aiMonthly)}/mes</strong>
                </p>
                <p className={styles.modalDetail}>
                  Incluye: Reportes AI mensuales, predicciones inteligentes, recomendaciones de optimizacion y analisis de recursos.
                </p>
              </>
            )}
            {showModal === 'add-maintenance' && (
              <>
                <h3 className={styles.modalTitle}>Agregar Add-on Mantenimiento</h3>
                <p className={styles.modalText}>
                  Costo adicional: <strong>+{formatCurrency(PRICING.maintenanceMonthly)}/mes</strong> + costo de equipos reemplazados
                </p>
                <p className={styles.modalDetail}>
                  Incluye: Mantenimiento preventivo antes de fallas, mano de obra incluida. Los equipos que se reemplacen se facturan aparte.
                </p>
              </>
            )}
            {showModal === 'remove-ai' && (
              <>
                <h3 className={styles.modalTitle}>Quitar Add-on AI</h3>
                <p className={styles.modalText}>
                  Nuevo costo: <strong>{formatCurrency(calculateMonthlyPrice(false, maintenanceAddon))}/mes</strong>
                </p>
                <p className={styles.modalWarning}>
                  Perderas acceso a reportes AI, predicciones y recomendaciones.
                </p>
              </>
            )}
            {showModal === 'remove-maintenance' && (
              <>
                <h3 className={styles.modalTitle}>Quitar Add-on Mantenimiento</h3>
                <p className={styles.modalText}>
                  Nuevo costo: <strong>{formatCurrency(calculateMonthlyPrice(aiAddon, false))}/mes</strong>
                </p>
                <p className={styles.modalWarning}>
                  Perderas acceso al mantenimiento preventivo de instalaciones. El soporte tecnico de sensores Telemetrix se mantiene segun garantia.
                </p>
              </>
            )}
            {showModal === 'renew' && (
              <>
                <h3 className={styles.modalTitle}>Renovar Suscripcion</h3>
                <p className={styles.modalText}>
                  Renovar por 12 meses adicionales al precio actual de <strong>{formatCurrency(totalMonthly)}/mes</strong>.
                </p>
                <p className={styles.modalDetail}>
                  Total anual: <strong>{formatCurrency(totalMonthly * 12)}</strong>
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
