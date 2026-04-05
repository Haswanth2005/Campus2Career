// User service - CRUD operations for user profiles
import supabase from '@/lib/supabase';
import type { UserProfile, UserRole, ApiResponse } from '@/types';

export async function createUserProfile(
  data: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'>
): Promise<ApiResponse<UserProfile>> {
  const { data: profile, error } = await supabase
    .from('users')
    .insert(data)
    .select()
    .single();

  return {
    data: profile,
    error: error?.message || null,
    success: !error,
  };
}

export async function getUserByFirebaseUid(
  firebaseUid: string
): Promise<ApiResponse<UserProfile>> {
  const { data: profile, error } = await supabase
    .from('users')
    .select('*')
    .eq('firebase_uid', firebaseUid)
    .single();

  return {
    data: profile,
    error: error?.message || null,
    success: !error,
  };
}

export async function updateUserProfile(
  id: string,
  updates: Partial<UserProfile>
): Promise<ApiResponse<UserProfile>> {
  const { data: profile, error } = await supabase
    .from('users')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  return {
    data: profile,
    error: error?.message || null,
    success: !error,
  };
}

export async function getUsersByRole(
  role: UserRole
): Promise<ApiResponse<UserProfile[]>> {
  const { data: profiles, error } = await supabase
    .from('users')
    .select('*')
    .eq('role', role)
    .order('created_at', { ascending: false });

  return {
    data: profiles,
    error: error?.message || null,
    success: !error,
  };
}
