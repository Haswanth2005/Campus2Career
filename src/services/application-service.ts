import supabase from '@/lib/supabase';
import type { Application, ApplicationStatus, ApiResponse } from '@/types';

export async function createApplication(
  data: Omit<Application, 'id' | 'applied_at' | 'updated_at' | 'internship' | 'student'>
): Promise<ApiResponse<Application>> {
  const { data: application, error } = await supabase
    .from('applications')
    .insert(data)
    .select()
    .single();

  return { data: application, error: error?.message || null, success: !error };
}

export async function getApplicationsByStudent(
  studentId: string
): Promise<ApiResponse<Application[]>> {
  const { data, error } = await supabase
    .from('applications')
    .select('*, internship:internships(*, company:users!company_id(*))')
    .eq('student_id', studentId)
    .order('applied_at', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function getApplicationsByInternship(
  internshipId: string
): Promise<ApiResponse<Application[]>> {
  const { data, error } = await supabase
    .from('applications')
    .select('*, student:users!student_id(*)')
    .eq('internship_id', internshipId)
    .order('applied_at', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function updateApplicationStatus(
  id: string,
  status: ApplicationStatus
): Promise<ApiResponse<Application>> {
  const { data, error } = await supabase
    .from('applications')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  return { data, error: error?.message || null, success: !error };
}
