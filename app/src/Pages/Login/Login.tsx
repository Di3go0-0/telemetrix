import { useState, type FormEvent } from 'react';
import { useNavigate, Navigate } from 'react-router';
import { useAuth } from '../../Contexts/Auth';
import { AuthLayout } from '../../Layouts/AuthLayout';
import { ThemeToggle } from '../../Components/ThemeToggle';
import { Button } from '../../Components/Button';
import styles from './Login.module.css';

export const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Ingresa usuario y contrasena');
      return;
    }

    const success = login(username, password);
    if (success) {
      navigate('/app', { replace: true });
    } else {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <AuthLayout>
      <div className={styles.card}>
        <div className={styles.themeToggleWrapper}>
          <ThemeToggle />
        </div>

        <div className={styles.header}>
          <div className={styles.logo}>T</div>
          <h1 className={styles.title}>Telemetrix</h1>
          <p className={styles.subtitle}>Monitoreo inteligente de infraestructura</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="username" className={styles.label}>Usuario</label>
            <input
              id="username"
              type="text"
              className={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingresa tu usuario"
              autoComplete="username"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>Contrasena</label>
            <input
              id="password"
              type="password"
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresa tu contrasena"
              autoComplete="current-password"
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <Button type="submit" variant="primary" className={styles.submitBtn}>
            Iniciar sesion
          </Button>
        </form>

        <div className={styles.hint}>
          <p>Demo: admin / admin123</p>
        </div>
      </div>
    </AuthLayout>
  );
};
