import supabase from '@/lib/supabase';
import type { Internship, InternshipStatus, ApiResponse, PaginatedResponse } from '@/types';

export async function createInternship(
  data: Omit<Internship, 'id' | 'created_at' | 'updated_at' | 'company'>
): Promise<ApiResponse<Internship>> {
  const { data: internship, error } = await supabase
    .from('internships')
    .insert(data)
    .select()
    .single();

  return { data: internship, error: error?.message || null, success: !error };
}

export async function getInternships(
  page: number = 1,
  perPage: number = 12,
  filters?: {
    status?: InternshipStatus;
    type?: string;
    search?: string;
    skills?: string[];
  }
): Promise<PaginatedResponse<Internship>> {
  let query = supabase
    .from('internships')
    .select('*, company:users!company_id(*)', { count: 'exact' });

  if (filters?.status) query = query.eq('status', filters.status);
  if (filters?.type) query = query.eq('type', filters.type);
  if (filters?.search) query = query.ilike('title', `%${filters.search}%`);
  if (filters?.skills?.length) query = query.overlaps('skills_required', filters.skills);

  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  const { data, error, count } = await query
    .order('created_at', { ascending: false })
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

export async function getInternshipById(id: string): Promise<ApiResponse<Internship>> {
  const { data, error } = await supabase
    .from('internships')
    .select('*, company:users!company_id(*)')
    .eq('id', id)
    .single();

  return { data, error: error?.message || null, success: !error };
}

export async function updateInternship(
  id: string,
  updates: Partial<Internship>
): Promise<ApiResponse<Internship>> {
  const { data, error } = await supabase
    .from('internships')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  return { data, error: error?.message || null, success: !error };
}

export async function deleteInternship(id: string): Promise<ApiResponse<null>> {
  const { error } = await supabase.from('internships').delete().eq('id', id);
  return { data: null, error: error?.message || null, success: !error };
}

export async function getInternshipsByCompany(companyId: string): Promise<ApiResponse<Internship[]>> {
  const { data, error } = await supabase
    .from('internships')
    .select('*, company:users!company_id(*)')
    .eq('company_id', companyId)
    .order('created_at', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}
