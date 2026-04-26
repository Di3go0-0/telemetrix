import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../../Components/Card';
import { Button } from '../../Components/Button';
import { useAuth } from '../../Contexts/Auth';
import { mockClients, mockTelecomTowers, mockFishFarm, PRICING } from '../../Data';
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

  // Nuevo modelo: tier + aiAddon
  const tier = client.tier;
  const aiAddon = client.aiAddon;
  const isBasic = tier === 'basic';
  const isPlus = tier === 'plus';
  // Calcular si esta en año 1 (pagando instalacion)
  const startDate = new Date(sub.startDate);
  const monthsSinceStart = Math.floor((Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
  const isFirstYear = monthsSinceStart < 12;
  const installmentMonthly = isFirstYear ? Math.round((PRICING.installationPerSite * client.sites) / PRICING.installmentMonths) : 0;

  const isTelecom = sub.type === 'telecom';
  const currentSites = isTelecom
    ? mockTelecomTowers.map((t) => t.name)
    : mockFishFarm.ponds.map((p) => p.name);
  const siteLabel = isTelecom ? 'torres' : 'estanques';
  const pricePerSite = isPlus ? PRICING.plusPerSite : PRICING.basicPerSite;
  const [extraSites, setExtraSites] = useState(0);
  const [addSiteSuccess, setAddSiteSuccess] = useState('');

  const handleAddSites = () => {
    if (extraSites <= 0) return;
    setAddSiteSuccess(`${extraSites} ${siteLabel} agregado(s). Nuevo costo mensual: ${formatCurrency(sub.monthlyPrice + extraSites * pricePerSite)}/mes`);
    setExtraSites(0);
    setTimeout(() => setAddSiteSuccess(''), 5000);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Mi Plan</h1>

      <div className={styles.grid}>
        <Card>
          <div className={styles.planHeader}>
            <div>
              <div style={{ display: 'flex', gap: 'var(--space-xs)', marginBottom: 'var(--space-sm)' }}>
                <span className={`${styles.planBadge} ${isPlus ? styles.planPremium : styles.planNormal}`}>
                  {isPlus ? 'Plus' : 'Basico'}
                </span>
                {aiAddon && <span className={`${styles.planBadge} ${styles.planPremium}`}>AI</span>}
              </div>
              <h2 className={styles.planPrice}>
                {formatCurrency(sub.monthlyPrice + installmentMonthly)}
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
              <span className={styles.detailValue}>{isPlus ? 'Plus' : 'Basico'}{aiAddon ? ' + AI' : ''}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Sitios monitoreados</span>
              <span className={styles.detailValue}>{client.sites} {siteLabel}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Plataforma</span>
              <span className={styles.detailValue}>{formatCurrency(sub.monthlyPrice)}/mes</span>
            </div>
            {isFirstYear && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Cuota instalacion (year 1)</span>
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
            <li className={styles.feature}>Monitoreo en tiempo real 24/7</li>
            <li className={styles.feature}>Alertas y notificaciones</li>
            <li className={styles.feature}>Dashboard personalizado</li>
            <li className={styles.feature}>Mantenimiento de sensores Telemetrix</li>
            <li className={styles.feature}>Historial de datos 30 dias</li>
            {isPlus && (
              <>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Mantenimiento de instalaciones</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Tecnicos para {isTelecom ? 'torres' : 'estanques'}</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Dashboard de facturacion</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Soporte prioritario 24/7</li>
              </>
            )}
            {aiAddon && (
              <>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Reportes AI mensuales</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Predicciones inteligentes</li>
                <li className={`${styles.feature} ${styles.premiumFeature}`}>Recomendaciones de optimizacion</li>
              </>
            )}
          </ul>

          {isBasic && (
            <div className={styles.upgradeCta}>
              <p className={styles.upgradeText}>
                Upgrade a Plus por {formatCurrency(PRICING.plusPerSite)}/sitio/mes - incluye mantenimiento de instalaciones, tecnicos y soporte 24/7
              </p>
              <Button variant="primary" onClick={() => setShowModal('upgrade')}>Upgrade a Plus</Button>
            </div>
          )}
          {!aiAddon && (
            <div className={styles.upgradeCta}>
              <p className={styles.upgradeText}>
                Agrega AI por +{formatCurrency(PRICING.aiAddonPerSite)}/sitio/mes - reportes inteligentes, predicciones y recomendaciones
              </p>
              <Button variant="primary" onClick={() => setShowModal('add-ai')}>Agregar AI</Button>
            </div>
          )}
        </Card>
      </div>

      {isPlus && (
        <Card>
          <div className={styles.upgradeCta} onClick={() => navigate('/app/maintenance-log')} style={{ cursor: 'pointer' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, marginBottom: 'var(--space-xs)' }}>Facturacion de Mantenimiento</h3>
              <p className={styles.upgradeText}>Ver facturas, costos de repuestos, mano de obra y estado de pagos de tu plan Plus</p>
            </div>
            <span style={{ fontSize: 'var(--text-2xl)', color: 'var(--color-accent)' }}>&rarr;</span>
          </div>
        </Card>
      )}

      <Card>
        <h3 className={styles.cardTitle}>Sitios Monitoreados ({currentSites.length} {siteLabel})</h3>
        <div className={styles.sitesList}>
          {currentSites.map((name) => (
            <div key={name} className={styles.siteItem}>
              <span className={styles.siteDot} />
              <span className={styles.siteName}>{name}</span>
            </div>
          ))}
        </div>

        <div className={styles.addSiteSection}>
          <h4 className={styles.addSiteTitle}>Agregar {siteLabel}</h4>
          <p className={styles.addSitePrice}>Precio por {isTelecom ? 'torre' : 'estanque'}: <strong>{formatCurrency(pricePerSite)}/mes</strong></p>
          <div className={styles.addSiteRow}>
            <div className={styles.quantityControl}>
              <button className={styles.qtyBtn} onClick={() => setExtraSites(Math.max(0, extraSites - 1))}>-</button>
              <span className={styles.qtyValue}>{extraSites}</span>
              <button className={styles.qtyBtn} onClick={() => setExtraSites(extraSites + 1)}>+</button>
            </div>
            {extraSites > 0 && (
              <span className={styles.addSiteCost}>+{formatCurrency(extraSites * pricePerSite)}/mes</span>
            )}
            <Button variant="primary" size="sm" onClick={handleAddSites} disabled={extraSites === 0}>
              Agregar
            </Button>
          </div>
          {addSiteSuccess && <p className={styles.addSiteSuccess}>{addSiteSuccess}</p>}
        </div>
      </Card>

      <Card>
        <h3 className={styles.cardTitle}>Acciones</h3>
        <div className={styles.actions}>
          {isBasic && (
            <Button variant="primary" onClick={() => setShowModal('upgrade')}>Upgrade a Plus</Button>
          )}
          {!aiAddon && (
            <Button variant="primary" onClick={() => setShowModal('add-ai')}>Agregar AI</Button>
          )}
          {isPlus && (
            <Button variant="secondary" onClick={() => setShowModal('downgrade')}>Cambiar a Basico</Button>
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
                <h3 className={styles.modalTitle}>Upgrade a Plus</h3>
                <p className={styles.modalText}>
                  Nuevo costo: <strong>{formatCurrency(PRICING.plusPerSite * client.sites)}/mes</strong> ({client.sites} sitios x {formatCurrency(PRICING.plusPerSite)})
                </p>
                <p className={styles.modalDetail}>
                  Incluye: Todo lo del plan Basico + mantenimiento de instalaciones, tecnicos dedicados y soporte 24/7.
                </p>
              </>
            )}
            {showModal === 'add-ai' && (
              <>
                <h3 className={styles.modalTitle}>Agregar Add-on AI</h3>
                <p className={styles.modalText}>
                  Costo adicional: <strong>+{formatCurrency(PRICING.aiAddonPerSite * client.sites)}/mes</strong> ({client.sites} sitios x {formatCurrency(PRICING.aiAddonPerSite)})
                </p>
                <p className={styles.modalDetail}>
                  Incluye: Reportes AI mensuales, predicciones inteligentes, recomendaciones de optimizacion y analisis de recursos.
                </p>
              </>
            )}
            {showModal === 'downgrade' && (
              <>
                <h3 className={styles.modalTitle}>Cambiar a Basico</h3>
                <p className={styles.modalText}>
                  Nuevo costo: <strong>{formatCurrency(PRICING.basicPerSite * client.sites)}/mes</strong>
                </p>
                <p className={styles.modalWarning}>
                  Perderas acceso al mantenimiento de instalaciones y soporte 24/7. Solo se mantendra monitoreo y mantenimiento de sensores Telemetrix.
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
