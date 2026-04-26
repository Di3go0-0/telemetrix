import { useState } from 'react';
import { Outlet } from 'react-router';
import { Sidebar } from '../../Components/Sidebar';
import { Header } from '../../Components/Header';
import { useMediaQuery } from '../../Hooks';
import styles from './DashboardLayout.module.css';

export const DashboardLayout = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [collapsed, setCollapsed] = useState(isMobile);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleToggle = () => {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
    } else {
      setCollapsed((prev) => !prev);
    }
  };

  return (
    <div className={styles.layout}>
      {isMobile && mobileOpen && (
        <div className={styles.overlay} onClick={() => setMobileOpen(false)} aria-hidden="true" />
      )}

      <div className={`${styles.sidebarWrapper} ${isMobile && !mobileOpen ? styles.hidden : ''}`}>
        <Sidebar collapsed={!isMobile && collapsed} onToggle={handleToggle} />
      </div>

      <div
        className={styles.main}
        style={{
          marginLeft: isMobile ? 0 : collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
        }}
      >
        <Header onMenuToggle={isMobile ? handleToggle : undefined} />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
