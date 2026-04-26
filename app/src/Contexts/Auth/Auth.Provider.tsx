import { useCallback, type ReactNode } from 'react';
import { AuthContext } from './Auth.Context';
import { useLocalStorage } from '../../Hooks';
import { mockUsers } from '../../Data/mockUsers';
import type { User } from '../../Types';

interface Props {
  children: ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser, removeUser] = useLocalStorage<User | null>('telemetrix-user', null);

  const login = useCallback(
    (username: string, password: string): boolean => {
      const found = mockUsers.find(
        (u) => u.username === username && u.password === password,
      );
      if (found) {
        setUser(found);
        return true;
      }
      return false;
    },
    [setUser],
  );

  const logout = useCallback(() => {
    removeUser();
  }, [removeUser]);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: user !== null, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
