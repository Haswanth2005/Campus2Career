'use client';

import { create } from 'zustand';
import { onAuthStateChanged, auth, type User } from '@/lib/firebase';
import type { UserProfile, UserRole } from '@/types';
import supabase from '@/lib/supabase';

interface AuthState {
  firebaseUser: User | null;
  profile: UserProfile | null;
  role: UserRole | null;
  loading: boolean;
  initialized: boolean;
  setFirebaseUser: (user: User | null) => void;
  setProfile: (profile: UserProfile | null) => void;
  setRole: (role: UserRole | null) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
  fetchProfile: (uid: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  firebaseUser: null,
  profile: null,
  role: null,
  loading: true,
  initialized: false,
  setFirebaseUser: (user) => set({ firebaseUser: user }),
  setProfile: (profile) => set({ profile, role: profile?.role || null }),
  setRole: (role) => set({ role }),
  setLoading: (loading) => set({ loading }),
  reset: () => set({ firebaseUser: null, profile: null, role: null, loading: false }),
  fetchProfile: async (uid: string) => {
    try {
      const { data } = await supabase
        .from('users')
        .select('*')
        .eq('firebase_uid', uid)
        .single();
      if (data) {
        set({ profile: data as UserProfile, role: data.role as UserRole });
      }
    } catch {
      // Profile not yet created — user needs to select role
    }
  },
}));

export function initAuthListener() {
  return onAuthStateChanged(auth, async (user) => {
    const store = useAuthStore.getState();
    store.setFirebaseUser(user);
    if (user) {
      await store.fetchProfile(user.uid);
    } else {
      store.reset();
    }
    useAuthStore.setState({ initialized: true, loading: false });
  });
}
