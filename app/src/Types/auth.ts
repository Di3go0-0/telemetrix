export type UserRole = 'admin' | 'telecom' | 'fishfarm-normal' | 'fishfarm-premium' | 'technician';

export interface User {
  id: string;
  username: string;
  password: string;
  name: string;
  role: UserRole;
  avatar?: string;
  company: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
