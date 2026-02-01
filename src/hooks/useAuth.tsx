import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { AuthState } from '@/types';
import { mockApi, currentUser } from '@/data/mockData';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Initialize state from localStorage
  const [state, setState] = useState<AuthState>(() => {
    const savedAuth = localStorage.getItem('nezuko-auth');
    if (savedAuth) {
      try {
        return JSON.parse(savedAuth);
      } catch (e) {
        console.error('Failed to parse auth state', e);
      }
    }
    return {
      isAuthenticated: false,
      user: null,
      token: null,
    };
  });
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (_email: string, _password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      // For demo purposes, accept any email/password combination
      await mockApi.delay(800);
      
      const newState = {
        isAuthenticated: true,
        user: currentUser,
        token: 'mock-jwt-token-' + Date.now(),
      };
      
      setState(newState);
      localStorage.setItem('nezuko-auth', JSON.stringify(newState));
      
      return { success: true };
    } catch {
      return { success: false, error: 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    const newState = {
      isAuthenticated: false,
      user: null,
      token: null,
    };
    setState(newState);
    localStorage.removeItem('nezuko-auth');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
