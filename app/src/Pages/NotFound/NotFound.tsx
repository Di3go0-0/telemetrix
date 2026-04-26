import { Link } from 'react-router';
import { Logo } from '../../Components/Logo';
import styles from './NotFound.module.css';

export const NotFound = () => {
  return (
    <div className={styles.container}>
      <div className={styles.logoWrap}><Logo size={48} /></div>
      <h1 className={styles.code}>404</h1>
      <p className={styles.message}>Pagina no encontrada</p>
      <p className={styles.hint}>La pagina que buscas no existe o fue movida.</p>
      <div className={styles.actions}>
        <Link to="/" className={styles.link}>Ir al inicio</Link>
        <Link to="/login" className={styles.linkSecondary}>Iniciar sesion</Link>
      </div>
    </div>
  );
};
