'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface AuthMember {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'creator' | 'admin';
  avatarUrl?: string | null;
}

interface AuthContextType {
  member: AuthMember | null;
  loading: boolean;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  member: null,
  loading: true,
  logout: async () => {},
  refresh: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<AuthMember | null>(null);
  const [loading, setLoading] = useState(true);

  async function checkAuth() {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = (await res.json()) as { member: AuthMember | null };
        setMember(data.member);
      } else {
        setMember(null);
      }
    } catch {
      setMember(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  async function logout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setMember(null);
      window.location.href = '/';
    }
  }

  return (
    <AuthContext.Provider value={{ member, loading, logout, refresh: checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
