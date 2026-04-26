import { NavLink } from 'react-router';
import { useAuth } from '../../Contexts/Auth';
import type { UserRole } from '../../Types';
import styles from './Sidebar.module.css';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/app/admin', icon: '\u2302', roles: ['admin'] },
  { label: 'Clientes', path: '/app/admin/clients', icon: '\u263A', roles: ['admin'] },
  { label: 'Dashboard', path: '/app/telecom', icon: '\u2302', roles: ['telecom'] },
  { label: 'Mantenimiento', path: '/app/telecom/maintenance', icon: '\u2699', roles: ['telecom'] },
  { label: 'Suscripcion', path: '/app/subscription', icon: '\u2606', roles: ['telecom'] },
  { label: 'Dashboard', path: '/app/fishfarm', icon: '\u2302', roles: ['fishfarm-normal', 'fishfarm-premium'] },
  { label: 'AI Reports', path: '/app/fishfarm/ai-reports', icon: '\u2605', roles: ['fishfarm-premium'] },
  { label: 'Suscripcion', path: '/app/subscription', icon: '\u2606', roles: ['fishfarm-normal', 'fishfarm-premium'] },
];

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar = ({ collapsed, onToggle }: Props) => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const filteredItems = navItems.filter((item) => item.roles.includes(user.role));

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`} aria-label="Navegacion principal">
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true">T</span>
        {!collapsed && <span className={styles.brandName}>Telemetrix</span>}
      </div>

      <button className={styles.collapseBtn} onClick={onToggle} aria-label={collapsed ? 'Expandir menu' : 'Colapsar menu'}>
        {collapsed ? '\u276F' : '\u276E'}
      </button>

      <nav className={styles.nav} aria-label="Menu principal">
        {filteredItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
            aria-label={item.label}
          >
            <span className={styles.navIcon} aria-hidden="true">{item.icon}</span>
            {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>{user.name.charAt(0)}</div>
          {!collapsed && (
            <div className={styles.userDetails}>
              <span className={styles.userName}>{user.name}</span>
              <span className={styles.userCompany}>{user.company}</span>
            </div>
          )}
        </div>
        <button className={styles.logoutBtn} onClick={logout} aria-label="Cerrar sesion">
          {collapsed ? '\u2190' : 'Salir'}
        </button>
      </div>
    </aside>
  );
};
