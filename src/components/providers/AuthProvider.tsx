'use client';

import { useEffect } from 'react';
import { useAuthStore, initAuthListener } from '@/store/auth-store';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const setLoading = useAuthStore((s) => s.setLoading);

  useEffect(() => {
    const unsubscribe = initAuthListener();
    // Set loading false after a timeout in case Firebase doesn't respond
    const timeout = setTimeout(() => setLoading(false), 3000);
    return () => {
      unsubscribe();
      clearTimeout(timeout);
    };
  }, [setLoading]);

  return <>{children}</>;
}
