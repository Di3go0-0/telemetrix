import type { ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../../Contexts/Auth';
import type { UserRole } from '../../Types';
import styles from './Sidebar.module.css';

interface NavItem {
  label: string;
  path: string;
  icon: ReactNode;
  roles: UserRole[];
}

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const DashboardIcon = () => <Icon d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />;
const UsersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const WrenchIcon = () => <Icon d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />;
const CreditCardIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" />
  </svg>
);
const SparklesIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" /><path d="M19 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
  </svg>
);
const LogOutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/app/admin', icon: <DashboardIcon />, roles: ['admin'] },
  { label: 'Clientes', path: '/app/admin/clients', icon: <UsersIcon />, roles: ['admin'] },
  { label: 'Dashboard', path: '/app/telecom', icon: <DashboardIcon />, roles: ['telecom'] },
  { label: 'Mantenimiento', path: '/app/telecom/maintenance', icon: <WrenchIcon />, roles: ['telecom'] },
  { label: 'Suscripcion', path: '/app/subscription', icon: <CreditCardIcon />, roles: ['telecom'] },
  { label: 'Dashboard', path: '/app/fishfarm', icon: <DashboardIcon />, roles: ['fishfarm-normal', 'fishfarm-premium'] },
  { label: 'AI Reports', path: '/app/fishfarm/ai-reports', icon: <SparklesIcon />, roles: ['fishfarm-premium'] },
  { label: 'Suscripcion', path: '/app/subscription', icon: <CreditCardIcon />, roles: ['fishfarm-normal', 'fishfarm-premium'] },
];

interface Props {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar = ({ collapsed, onToggle }: Props) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const filteredItems = navItems.filter((item) => item.roles.includes(user.role));

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`} aria-label="Navegacion principal">
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true">T</span>
        {!collapsed && <span className={styles.brandName}>Telemetrix</span>}
      </div>

      <button className={styles.collapseBtn} onClick={onToggle} aria-label={collapsed ? 'Expandir menu' : 'Colapsar menu'}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {collapsed ? <polyline points="9 18 15 12 9 6" /> : <polyline points="15 18 9 12 15 6" />}
        </svg>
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
        <div className={styles.userInfo} onClick={() => navigate('/app/profile')} style={{ cursor: 'pointer' }}>
          <div className={styles.avatar}>{user.name.charAt(0)}</div>
          {!collapsed && (
            <div className={styles.userDetails}>
              <span className={styles.userName}>{user.name}</span>
              <span className={styles.userCompany}>{user.company}</span>
            </div>
          )}
        </div>
        <button className={styles.logoutBtn} onClick={logout} aria-label="Cerrar sesion">
          {collapsed ? <LogOutIcon /> : <><LogOutIcon /> Salir</>}
        </button>
      </div>
    </aside>
  );
};
