import { Navigate } from 'react-router';
import { useAuth } from '../../Contexts/Auth';
import type { UserRole } from '../../Types';

const roleRoutes: Record<UserRole, string> = {
  admin: '/admin',
  telecom: '/telecom',
  'fishfarm-normal': '/fishfarm',
  'fishfarm-premium': '/fishfarm',
};

export const RoleRedirect = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={roleRoutes[user.role]} replace />;
};
