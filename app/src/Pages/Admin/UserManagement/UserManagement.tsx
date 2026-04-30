import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../../../Components/Card';
import { Button } from '../../../Components/Button';
import { mockClients, PRICING, calculateMonthlyPrice, calculateInstallationMonthly, calculateFirstYearMonthly, getInstallationDiscount } from '../../../Data';
import { formatCurrency, formatTierName } from '../../../Utils';
import type { Client } from '../../../Types';
import styles from './UserManagement.module.css';

type ModalType = 'new-company' | null;
type SectorFilter = 'all' | 'telecom' | 'fishfarm';

const typeLabels = { telecom: 'Telecomunicaciones', fishfarm: 'Piscifactoria' };

export const UserManagement = () => {
  const navigate = useNavigate();
  const [companies] = useState<Client[]>(mockClients);
  const [modal, setModal] = useState<ModalType>(null);
  const [sector, setSector] = useState<SectorFilter>('all');

  // Form state
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPassword, setContactPassword] = useState('');
  const [companyType, setCompanyType] = useState<'telecom' | 'fishfarm'>('telecom');
  const [aiAddon, setAiAddon] = useState(false);
  const [maintenanceAddon, setMaintenanceAddon] = useState(false);
  const [installations, setInstallations] = useState(1);
  const [withDevices, setWithDevices] = useState(true);
  const [success, setSuccess] = useState('');

  const monthlyTotal = calculateMonthlyPrice(aiAddon, maintenanceAddon);
  const discount = getInstallationDiscount(installations);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactName.trim() || !contactEmail.trim() || !contactPassword.trim()) return;
    setSuccess(`Empresa "${companyName}" creada con ${installations} instalacion(es). Encargado: ${contactName} (${contactEmail}). Plan: ${formatTierName(aiAddon, maintenanceAddon, false, false)} - ${formatCurrency(monthlyTotal)}/mes`);
    setModal(null);
    setCompanyName('');
    setContactName('');
    setContactEmail('');
    setContactPassword('');
    setCompanyType('telecom');
    setAiAddon(false);
    setMaintenanceAddon(false);
    setInstallations(1);
    setWithDevices(true);
    setTimeout(() => setSuccess(''), 6000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Gestion de Empresas</h1>
          <p className={styles.subtitle}>Administrar empresas, encargados y suscripciones</p>
        </div>
        <Button variant="primary" onClick={() => setModal('new-company')}>+ Nueva Empresa</Button>
      </div>

      {success && <p className={styles.successMsg}>{success}</p>}

      <div className={styles.filterRow}>
        {([['all', 'Todas'], ['telecom', 'Telecom'], ['fishfarm', 'Piscifactoria']] as const).map(([key, label]) => (
          <button key={key} className={`${styles.filterBtn} ${sector === key ? styles.filterActive : ''}`} onClick={() => setSector(key)}>{label}</button>
        ))}
      </div>

      <div className={styles.companyList}>
        {companies.filter((c) => sector === 'all' || c.type === sector).map((c) => (
          <Card key={c.id}>
            <div className={styles.companyRow} onClick={() => navigate(`/app/admin/clients/${c.id}`)} style={{ cursor: 'pointer' }}>
              <div className={styles.companyMain}>
                <div className={styles.companyHeader}>
                  <h3 className={styles.companyName}>{c.name}</h3>
                  <span className={`${styles.statusBadge} ${c.status === 'active' ? styles.statusActive : c.status === 'churning' ? styles.statusChurning : styles.statusInactive}`}>
                    {c.status === 'active' ? 'Activa' : c.status === 'churning' ? 'En riesgo' : 'Inactiva'}
                  </span>
                </div>
                <div className={styles.companyMeta}>
                  <span className={`${styles.typeBadge} ${c.type === 'telecom' ? styles.typeTelecom : styles.typeFishfarm}`}>
                    {typeLabels[c.type]}
                  </span>
                  <span className={styles.tierBadge}>{formatTierName(c.aiAddon, c.maintenanceAddon, c.storageAddon, c.platformSupportAddon)}</span>
                  <span className={styles.siteCount}>{c.installations} instalacion(es)</span>
                </div>
              </div>
              <div className={styles.companyRight}>
                <span className={styles.companyPrice}>{formatCurrency(c.subscription.monthlyPrice)}/mes</span>
                <span className={styles.companyEmail}>{c.contactEmail}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {modal === 'new-company' && (
        <div className={styles.modalOverlay} onClick={() => setModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>Nueva Empresa</h3>
            <form className={styles.form} onSubmit={handleCreate}>
              <div className={styles.formSection}>
                <h4 className={styles.formSectionTitle}>Datos de la empresa</h4>
                <div className={styles.field}>
                  <label className={styles.label}>Nombre de la empresa</label>
                  <input className={styles.input} value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Ej: NuevaTelecom S.A." />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Tipo de servicio</label>
                  <select className={styles.select} value={companyType} onChange={(e) => setCompanyType(e.target.value as 'telecom' | 'fishfarm')}>
                    <option value="telecom">Telecomunicaciones</option>
                    <option value="fishfarm">Piscifactoria</option>
                  </select>
                </div>
              </div>

              <div className={styles.formSection}>
                <h4 className={styles.formSectionTitle}>Encargado / Administrador</h4>
                <div className={styles.field}>
                  <label className={styles.label}>Nombre completo</label>
                  <input className={styles.input} value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Nombre del encargado" />
                </div>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label className={styles.label}>Correo electronico</label>
                    <input className={styles.input} type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="correo@empresa.com" />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Contrasena</label>
                    <input className={styles.input} type="password" value={contactPassword} onChange={(e) => setContactPassword(e.target.value)} placeholder="Min. 6 caracteres" />
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h4 className={styles.formSectionTitle}>Instalacion</h4>
                <div className={styles.field}>
                  <label className={styles.label}>Cantidad de instalaciones</label>
                  <div className={styles.quantityRow}>
                    <button type="button" className={styles.qtyBtn} onClick={() => setInstallations(Math.max(1, installations - 1))}>-</button>
                    <span className={styles.qtyValue}>{installations}</span>
                    <button type="button" className={styles.qtyBtn} onClick={() => setInstallations(installations + 1)}>+</button>
                  </div>
                </div>
                <label className={styles.checkboxItem}>
                  <input type="checkbox" checked={withDevices} onChange={(e) => setWithDevices(e.target.checked)} />
                  Con dispositivos ({formatCurrency(PRICING.installWithDevices)}/instalacion vs {formatCurrency(PRICING.installWithoutDevices)} sin dispositivos)
                </label>
                {discount > 0 && (
                  <p style={{ color: 'var(--color-success)', fontSize: 'var(--text-sm)', margin: 'var(--space-xs) 0 0' }}>
                    Descuento por volumen: {discount * 100}% en instalaciones
                  </p>
                )}
              </div>

              <div className={styles.formSection}>
                <h4 className={styles.formSectionTitle}>Add-ons</h4>
                <label className={styles.checkboxItem}>
                  <input type="checkbox" checked={aiAddon} onChange={(e) => setAiAddon(e.target.checked)} />
                  Add-on AI (+{formatCurrency(PRICING.aiMonthly)}/mes) - Reportes, predicciones y recomendaciones
                </label>
                <label className={styles.checkboxItem}>
                  <input type="checkbox" checked={maintenanceAddon} onChange={(e) => setMaintenanceAddon(e.target.checked)} />
                  Add-on Mantenimiento (+{formatCurrency(PRICING.maintenanceMonthly)}/mes) - Mantenimiento preventivo, mano de obra incluida
                </label>
              </div>

              <div className={styles.priceSummary}>
                <div className={styles.priceRow}>
                  <span>Plataforma (precio fijo)</span>
                  <span>{formatCurrency(PRICING.platformMonthly)}/mes</span>
                </div>
                {aiAddon && (
                  <div className={styles.priceRow}>
                    <span>Add-on AI</span>
                    <span>+{formatCurrency(PRICING.aiMonthly)}/mes</span>
                  </div>
                )}
                {maintenanceAddon && (
                  <div className={styles.priceRow}>
                    <span>Add-on Mantenimiento</span>
                    <span>+{formatCurrency(PRICING.maintenanceMonthly)}/mes + equipos</span>
                  </div>
                )}
                <div className={styles.priceRow}>
                  <span>Instalacion ({installations} x {formatCurrency(withDevices ? PRICING.installWithDevices : PRICING.installWithoutDevices)}{discount > 0 ? ` - ${discount * 100}% dto.` : ''} en 12 cuotas)</span>
                  <span>{formatCurrency(calculateInstallationMonthly(installations, withDevices))}/mes</span>
                </div>
                <div className={`${styles.priceRow} ${styles.priceTotal}`}>
                  <span>Primer año</span>
                  <strong>{formatCurrency(calculateFirstYearMonthly(installations, withDevices, aiAddon, maintenanceAddon))}/mes</strong>
                </div>
                <div className={styles.priceRow}>
                  <span>A partir del 2do año</span>
                  <span>{formatCurrency(monthlyTotal)}/mes</span>
                </div>
              </div>

              <div className={styles.formActions}>
                <Button variant="secondary" onClick={() => setModal(null)}>Cancelar</Button>
                <Button type="submit" variant="primary">Crear Empresa</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
