import supabase from '@/lib/supabase';
import type { Application, ApplicationStatus, ApiResponse, PaginatedResponse } from '@/types';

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

export async function getApplicationById(id: string): Promise<ApiResponse<Application>> {
  const { data, error } = await supabase
    .from('applications')
    .select('*, internship:internships(*, company:users!company_id(*)), student:users!student_id(*)')
    .eq('id', id)
    .single();

  return { data, error: error?.message || null, success: !error };
}

export async function getApplicationsByStudent(
  studentId: string,
  status?: ApplicationStatus
): Promise<ApiResponse<Application[]>> {
  let query = supabase
    .from('applications')
    .select('*, internship:internships(*, company:users!company_id(*))')
    .eq('student_id', studentId);

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query.order('applied_at', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function getApplicationsByInternship(
  internshipId: string,
  page: number = 1,
  perPage: number = 20
): Promise<PaginatedResponse<Application>> {
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  const { data, error, count } = await supabase
    .from('applications')
    .select('*, student:users!student_id(*)', { count: 'exact' })
    .eq('internship_id', internshipId)
    .order('applied_at', { ascending: false })
    .range(from, to);

  const total = count || 0;

  return {
    data: data || [],
    total,
    page,
    per_page: perPage,
    total_pages: Math.ceil(total / perPage),
  };
}

export async function getApplicationsByCompany(
  companyId: string,
  status?: ApplicationStatus
): Promise<ApiResponse<Application[]>> {
  // First get all internships by this company
  const { data: internships } = await supabase
    .from('internships')
    .select('id')
    .eq('company_id', companyId);

  if (!internships || internships.length === 0) {
    return { data: [], error: null, success: true };
  }

  const internshipIds = internships.map(i => i.id);

  let query = supabase
    .from('applications')
    .select('*, internship:internships(*), student:users!student_id(*)')
    .in('internship_id', internshipIds);

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query.order('applied_at', { ascending: false });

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

export async function withdrawApplication(id: string): Promise<ApiResponse<Application>> {
  return updateApplicationStatus(id, 'withdrawn');
}

export async function checkExistingApplication(
  studentId: string,
  internshipId: string
): Promise<ApiResponse<Application | null>> {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .eq('student_id', studentId)
    .eq('internship_id', internshipId)
    .single();

  // PGRST116 means no rows found, which is not an error for this use case
  if (error && error.code !== 'PGRST116') {
    return { data: null, error: error.message, success: false };
  }

  return { data: data || null, error: null, success: true };
}

export async function getApplicationStats(studentId: string): Promise<{
  total: number;
  pending: number;
  reviewed: number;
  shortlisted: number;
  accepted: number;
  rejected: number;
}> {
  const { data } = await supabase
    .from('applications')
    .select('status')
    .eq('student_id', studentId);

  const apps = data || [];
  return {
    total: apps.length,
    pending: apps.filter(a => a.status === 'pending').length,
    reviewed: apps.filter(a => a.status === 'reviewed').length,
    shortlisted: apps.filter(a => a.status === 'shortlisted').length,
    accepted: apps.filter(a => a.status === 'accepted').length,
    rejected: apps.filter(a => a.status === 'rejected').length,
  };
}
