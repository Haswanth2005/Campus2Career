'use client';

import { useEffect } from 'react';
import { useAuthStore, initAuthListener } from '@/store/auth-store';
import { getUserByFirebaseUid } from '@/services/user-service';

/**
 * Hook to initialize Firebase auth listener and sync profile from Supabase.
 * Call this once in a top-level layout or provider.
 */
export function useAuth() {
  const {
    firebaseUser,
    profile,
    role,
    loading,
    initialized,
    setProfile,
    setLoading,
  } = useAuthStore();

  // Initialize Firebase auth listener on mount
  useEffect(() => {
    const unsubscribe = initAuthListener();
    return () => unsubscribe();
  }, []);

  // When Firebase user changes, fetch Supabase profile
  useEffect(() => {
    async function fetchProfile() {
      if (!firebaseUser) {
        setProfile(null);
        return;
      }
      setLoading(true);
      const { data } = await getUserByFirebaseUid(firebaseUser.uid);
      setProfile(data);
      setLoading(false);
    }
    if (initialized) {
      fetchProfile();
    }
  }, [firebaseUser, initialized, setProfile, setLoading]);

  return {
    user: firebaseUser,
    profile,
    role,
    loading,
    initialized,
    isAuthenticated: !!firebaseUser,
    hasProfile: !!profile,
  };
}
