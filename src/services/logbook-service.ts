import supabase from '@/lib/supabase';
import type { LogbookEntry, ApiResponse } from '@/types';

export async function createLogbookEntry(
  data: Omit<LogbookEntry, 'id' | 'created_at'>
): Promise<ApiResponse<LogbookEntry>> {
  const { data: entry, error } = await supabase
    .from('logbook_entries')
    .insert(data)
    .select()
    .single();

  return { data: entry, error: error?.message || null, success: !error };
}

export async function getLogbookByStudent(
  studentId: string
): Promise<ApiResponse<LogbookEntry[]>> {
  const { data, error } = await supabase
    .from('logbook_entries')
    .select('*')
    .eq('student_id', studentId)
    .order('date', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function updateLogbookEntry(
  id: string,
  updates: Partial<LogbookEntry>
): Promise<ApiResponse<LogbookEntry>> {
  const { data, error } = await supabase
    .from('logbook_entries')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  return { data, error: error?.message || null, success: !error };
}

export async function deleteLogbookEntry(id: string): Promise<ApiResponse<null>> {
  const { error } = await supabase.from('logbook_entries').delete().eq('id', id);
  return { data: null, error: error?.message || null, success: !error };
}
