import { useTheme } from '../../Contexts/Theme';
import styles from './ThemeToggle.module.css';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
    >
      <span className={styles.icon}>
        {theme === 'light' ? '\u263E' : '\u2600'}
      </span>
    </button>
  );
};
