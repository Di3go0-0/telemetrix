import { useState } from 'react';
import { Card } from '../../Components/Card';
import { useAuth } from '../../Contexts/Auth';
import { mockClients, calculateInstallationMonthly } from '../../Data';
import { formatCurrency, formatDate, formatTierName } from '../../Utils';
import styles from './Profile.module.css';

const roleLabels: Record<string, string> = {
  admin: 'Administrador',
  telecom: 'Telecomunicaciones',
  fishfarm: 'Piscifactoria',
  'fishfarm-ai': 'Piscifactoria + AI',
  technician: 'Tecnico Telemetrix',
};

export const Profile = () => {
  const { user } = useAuth();
  const [dataConsent, setDataConsent] = useState(true);
  const [commsConsent, setCommsConsent] = useState(true);

  if (!user) return null;

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Mi Perfil</h1>

      <div className={styles.grid}>
        <Card>
          <div className={styles.avatarSection}>
            <div className={styles.avatarLarge}>{user.name.charAt(0)}</div>
            <h2 className={styles.userName}>{user.name}</h2>
            <span className={styles.roleBadge}>{roleLabels[user.role]}</span>
          </div>
        </Card>

        <Card>
          <h3 className={styles.cardTitle}>Informacion de la Cuenta</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Usuario</span>
              <span className={styles.infoValue}>{user.username}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Nombre</span>
              <span className={styles.infoValue}>{user.name}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Empresa</span>
              <span className={styles.infoValue}>{user.company}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Rol</span>
              <span className={styles.infoValue}>{roleLabels[user.role]}</span>
            </div>
          </div>
        </Card>
      </div>

      {user.role !== 'admin' && user.role !== 'technician' && (() => {
        const client = mockClients.find((c) => c.name === user.company);
        if (!client) return null;
        const sub = client.subscription;
        const startDate = new Date(sub.startDate);
        const monthsSinceStart = Math.floor((Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
        const isFirstYear = monthsSinceStart < 12;
        const installment = isFirstYear ? calculateInstallationMonthly(client.installations, client.withDevices) : 0;
        return (
          <Card>
            <h3 className={styles.cardTitle}>Resumen de Cuenta</h3>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Plan</span>
                <span className={styles.infoValue}>{formatTierName(client.aiAddon, client.maintenanceAddon, client.storageAddon, client.platformSupportAddon)}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Instalaciones</span>
                <span className={styles.infoValue}>{client.installations} ({client.withDevices ? 'con dispositivos' : 'sin dispositivos'})</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Costo plataforma</span>
                <span className={styles.infoValue}>{formatCurrency(sub.monthlyPrice)}/mes</span>
              </div>
              {isFirstYear && (
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Cuota instalacion</span>
                  <span className={styles.infoValue} style={{ color: 'var(--color-warning)' }}>{formatCurrency(installment)}/mes (año 1)</span>
                </div>
              )}
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Total mensual</span>
                <span className={styles.infoValue} style={{ fontWeight: 700 }}>{formatCurrency(sub.monthlyPrice + installment)}/mes</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Vencimiento</span>
                <span className={styles.infoValue}>{formatDate(sub.endDate)}</span>
              </div>
            </div>
          </Card>
        );
      })()}

      <Card>
        <h3 className={styles.cardTitle}>Privacidad y Datos</h3>
        <p className={styles.privacyNote}>
          En cumplimiento de la Ley 1581 de 2012 (Habeas Data) y el Decreto 1377 de 2013, Telemetrix garantiza la proteccion de tus datos personales y de telemetria.
        </p>
        <div className={styles.toggleList}>
          <div className={styles.toggleItem}>
            <div className={styles.toggleInfo}>
              <span className={styles.toggleLabel}>Autorizo el tratamiento de mis datos personales</span>
              <span className={styles.toggleDesc}>Permite a Telemetrix procesar datos de monitoreo e informacion de cuenta</span>
            </div>
            <button
              className={`${styles.toggle} ${dataConsent ? styles.toggleOn : ''}`}
              onClick={() => setDataConsent(!dataConsent)}
              aria-label="Autorizar tratamiento de datos"
            >
              <span className={styles.toggleKnob} />
            </button>
          </div>
          <div className={styles.toggleItem}>
            <div className={styles.toggleInfo}>
              <span className={styles.toggleLabel}>Recibir comunicaciones de la plataforma</span>
              <span className={styles.toggleDesc}>Alertas por email, reportes mensuales y novedades del servicio</span>
            </div>
            <button
              className={`${styles.toggle} ${commsConsent ? styles.toggleOn : ''}`}
              onClick={() => setCommsConsent(!commsConsent)}
              aria-label="Autorizar comunicaciones"
            >
              <span className={styles.toggleKnob} />
            </button>
          </div>
        </div>
        <a href="#" className={styles.privacyLink} onClick={(e) => e.preventDefault()}>
          Leer Politica de Tratamiento de Datos Personales
        </a>
      </Card>
    </div>
  );
};
