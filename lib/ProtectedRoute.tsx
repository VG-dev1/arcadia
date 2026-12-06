import { ReactNode } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export const ProtectedRoute: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      if (typeof window !== 'undefined' && sessionStorage.getItem('arcadia:logout') === '1') {
        sessionStorage.removeItem('arcadia:logout');
        router.replace('/');
      } else {
        router.replace('/auth');
      }
    }
  }, [user, loading, router]);

  if (loading) {
    return <div style={{ color: 'white', padding: '100px', textAlign: 'center' }}>Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
};