import { Navigate } from 'react-router';
import { useAuth } from '../../Contexts/Auth';
import type { UserRole } from '../../Types';

const roleRoutes: Record<UserRole, string> = {
  admin: '/app/admin',
  telecom: '/app/telecom',
  'fishfarm-normal': '/app/fishfarm',
  'fishfarm-premium': '/app/fishfarm',
  technician: '/app/technician',
};

export const RoleRedirect = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={roleRoutes[user.role]} replace />;
};
