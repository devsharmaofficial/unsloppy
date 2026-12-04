'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { usePathname } from 'next/navigation';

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
  const pathname = usePathname();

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

  useEffect(() => {
    if (loading || member) return;
    const protectedRoute = pathname === '/saved' || pathname === '/creator' || pathname.startsWith('/workspace');
    if (protectedRoute) window.location.replace(`/sign-in?next=${encodeURIComponent(pathname)}`);
  }, [loading, member, pathname]);

  useEffect(() => {
    if (loading || !member) return;
    const creatorRoute = pathname === '/creator' || pathname.startsWith('/creator/');
    const customerRoute = pathname === '/workspace' || pathname.startsWith('/workspace/');
    if (member.role === 'creator' && customerRoute) window.location.replace('/creator');
    if (member.role === 'customer' && creatorRoute) window.location.replace('/workspace');
  }, [loading, member, pathname]);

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
