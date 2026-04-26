import { useAuth } from '../../Contexts/Auth';
import { ThemeToggle } from '../ThemeToggle';
import { Notifications } from '../Notifications';
import styles from './Header.module.css';

interface Props {
  onMenuToggle?: () => void;
}

export const Header = ({ onMenuToggle }: Props) => {
  const { user } = useAuth();

  const getRoleBadge = () => {
    if (!user) return '';
    const labels: Record<string, string> = {
      admin: 'Administrador',
      telecom: 'Telecomunicaciones',
      'fishfarm-normal': 'Piscifactoria',
      'fishfarm-premium': 'Piscifactoria AI',
      technician: 'Tecnico',
    };
    return labels[user.role] ?? user.role;
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {onMenuToggle && (
          <button className={styles.menuBtn} onClick={onMenuToggle} aria-label="Menu">
            &#9776;
          </button>
        )}
      </div>

      <div className={styles.right}>
        <span className={styles.roleBadge}>{getRoleBadge()}</span>
        <Notifications />
        <ThemeToggle />
      </div>
    </header>
  );
};
