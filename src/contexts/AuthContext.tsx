'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { loginAction, verifyMfaAction, logoutAction, switchRoleAction, getCurrentUserAction } from '@/app/actions/authActions';

export type UserRole = 'admin' | 'manager' | 'helpdesk' | 'network' | 'security' | 'asset' | 'employee';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  department: string;
  avatar: string;
  mfaEnabled: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; requiresMfa: boolean; error?: string }>;
  verifyMfa: (code: string) => Promise<boolean>;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => Promise<void>;
  pendingMfaUserEmail: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingMfaUserEmail, setPendingMfaUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await getCurrentUserAction();
        if (currentUser) {
          setUser(currentUser as unknown as AuthUser);
        }
      } catch (error) {
        console.error('Failed to fetch user session:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; requiresMfa: boolean; error?: string }> => {
    try {
      const result = await loginAction(email, password);
      if (!result.success) {
        return { success: false, requiresMfa: false, error: result.error };
      }
      
      if (result.requiresMfa) {
        setPendingMfaUserEmail(result.userEmail || email);
        return { success: true, requiresMfa: true };
      }
      
      setUser(result.user as AuthUser);
      return { success: true, requiresMfa: false };
    } catch (error) {
      return { success: false, requiresMfa: false, error: 'An unexpected error occurred.' };
    }
  };

  const verifyMfa = async (code: string): Promise<boolean> => {
    if (!pendingMfaUserEmail) return false;
    
    try {
      const result = await verifyMfaAction(pendingMfaUserEmail, code);
      if (result.success && result.user) {
        setUser(result.user as AuthUser);
        setPendingMfaUserEmail(null);
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  const logout = async () => {
    await logoutAction();
    setUser(null);
    setPendingMfaUserEmail(null);
  };

  const switchRole = async (role: UserRole) => {
    setIsLoading(true);
    try {
      const result = await switchRoleAction(role);
      if (result.success && result.user) {
        setUser(result.user as AuthUser);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, verifyMfa, logout, switchRole, pendingMfaUserEmail }}>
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
