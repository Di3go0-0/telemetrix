import { Card } from '../../Components/Card';
import { useAuth } from '../../Contexts/Auth';
import styles from './Profile.module.css';

const roleLabels: Record<string, string> = {
  admin: 'Administrador',
  telecom: 'Telecomunicaciones',
  'fishfarm-normal': 'Piscifactoria - Normal',
  'fishfarm-premium': 'Piscifactoria - AI',
};

export const Profile = () => {
  const { user } = useAuth();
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
    </div>
  );
};
