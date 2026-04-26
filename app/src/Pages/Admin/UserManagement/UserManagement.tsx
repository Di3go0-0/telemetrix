import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../../../Components/Card';
import { Button } from '../../../Components/Button';
import { mockClients, PRICING, calculateMonthlyPrice, calculateInstallationMonthly, calculateFirstYearMonthly } from '../../../Data';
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
  const [tier, setTier] = useState<'basic' | 'plus'>('basic');
  const [aiAddon, setAiAddon] = useState(false);
  const [sites, setSites] = useState(1);
  const [success, setSuccess] = useState('');

  const pricePerSite = tier === 'plus' ? PRICING.plusPerSite : PRICING.basicPerSite;
  const aiPerSite = aiAddon ? PRICING.aiAddonPerSite : 0;
  const monthlyTotal = calculateMonthlyPrice(tier, sites, aiAddon);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactName.trim() || !contactEmail.trim() || !contactPassword.trim()) return;
    setSuccess(`Empresa "${companyName}" creada con ${sites} sitios. Encargado: ${contactName} (${contactEmail}). Plan: ${formatTierName(tier, aiAddon)} - ${formatCurrency(monthlyTotal)}/mes`);
    setModal(null);
    setCompanyName('');
    setContactName('');
    setContactEmail('');
    setContactPassword('');
    setCompanyType('telecom');
    setTier('basic');
    setAiAddon(false);
    setSites(1);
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
                  <span className={styles.tierBadge}>{formatTierName(c.tier, c.aiAddon)}</span>
                  <span className={styles.siteCount}>{c.sites} sitios</span>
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
                <h4 className={styles.formSectionTitle}>Plan y monitoreo</h4>
                <div className={styles.field}>
                  <label className={styles.label}>Plan</label>
                  <select className={styles.select} value={tier} onChange={(e) => setTier(e.target.value as 'basic' | 'plus')}>
                    <option value="basic">Basico - Monitoreo + Mtto. sensores ({formatCurrency(PRICING.basicPerSite)}/sitio)</option>
                    <option value="plus">Plus - Basico + Mtto. instalaciones ({formatCurrency(PRICING.plusPerSite)}/sitio)</option>
                  </select>
                </div>
                <label className={styles.checkboxItem}>
                  <input type="checkbox" checked={aiAddon} onChange={(e) => setAiAddon(e.target.checked)} />
                  Add-on AI (+{formatCurrency(PRICING.aiAddonPerSite)}/sitio) - Reportes, predicciones y recomendaciones
                </label>
                <div className={styles.field}>
                  <label className={styles.label}>Cantidad de sitios ({companyType === 'telecom' ? 'torres' : 'estanques'})</label>
                  <div className={styles.quantityRow}>
                    <button type="button" className={styles.qtyBtn} onClick={() => setSites(Math.max(1, sites - 1))}>-</button>
                    <span className={styles.qtyValue}>{sites}</span>
                    <button type="button" className={styles.qtyBtn} onClick={() => setSites(sites + 1)}>+</button>
                  </div>
                </div>
              </div>

              <div className={styles.priceSummary}>
                <div className={styles.priceRow}>
                  <span>Plan {tier === 'plus' ? 'Plus' : 'Basico'} x {sites} sitios</span>
                  <span>{formatCurrency(sites * pricePerSite)}/mes</span>
                </div>
                {aiAddon && (
                  <div className={styles.priceRow}>
                    <span>Add-on AI x {sites} sitios</span>
                    <span>{formatCurrency(sites * aiPerSite)}/mes</span>
                  </div>
                )}
                <div className={styles.priceRow}>
                  <span>Instalacion sensores ({sites} sitios en 12 cuotas)</span>
                  <span>{formatCurrency(calculateInstallationMonthly(sites))}/mes</span>
                </div>
                <div className={`${styles.priceRow} ${styles.priceTotal}`}>
                  <span>Primer year</span>
                  <strong>{formatCurrency(calculateFirstYearMonthly(tier, sites, aiAddon))}/mes</strong>
                </div>
                <div className={styles.priceRow}>
                  <span>A partir del 2do year</span>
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
