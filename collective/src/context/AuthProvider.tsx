import { createContext, useState, ReactNode } from 'react';
import { AuthContextType, AuthState } from '../types/types';

interface AuthProviderProps {
  children: ReactNode;
}
// Create AuthContext with default empty values
const AuthContext = createContext<AuthContextType | undefined>({
  auth: undefined,
  setAuth: () => {},
  persist: true,
  setPersist: () => {},
});

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [auth, setAuth] = useState<AuthState | null>();
  const [persist, setPersist] = useState(
    JSON.parse(localStorage.getItem('persist') || 'false')
  );
  return (
    <AuthContext.Provider value={{ auth, setAuth, persist, setPersist }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
