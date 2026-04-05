import supabase from '@/lib/supabase';
import type { LogbookEntry, ApiResponse, PaginatedResponse } from '@/types';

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

export async function getLogbookEntryById(id: string): Promise<ApiResponse<LogbookEntry>> {
  const { data, error } = await supabase
    .from('logbook_entries')
    .select('*')
    .eq('id', id)
    .single();

  return { data, error: error?.message || null, success: !error };
}

export async function getLogbookByStudent(
  studentId: string,
  page: number = 1,
  perPage: number = 20
): Promise<PaginatedResponse<LogbookEntry>> {
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  const { data, error, count } = await supabase
    .from('logbook_entries')
    .select('*', { count: 'exact' })
    .eq('student_id', studentId)
    .order('date', { ascending: false })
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

export async function getLogbookByInternship(
  internshipId: string
): Promise<ApiResponse<LogbookEntry[]>> {
  const { data, error } = await supabase
    .from('logbook_entries')
    .select('*')
    .eq('internship_id', internshipId)
    .order('date', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function getLogbookEntriesByDateRange(
  studentId: string,
  startDate: string,
  endDate: string
): Promise<ApiResponse<LogbookEntry[]>> {
  const { data, error } = await supabase
    .from('logbook_entries')
    .select('*')
    .eq('student_id', studentId)
    .gte('date', startDate)
    .lte('date', endDate)
    .order('date', { ascending: true });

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

export async function getLogbookStats(studentId: string): Promise<{
  totalEntries: number;
  totalHours: number;
  skillsLearned: string[];
  currentStreak: number;
}> {
  const { data } = await supabase
    .from('logbook_entries')
    .select('date, hours_worked, skills_learned')
    .eq('student_id', studentId)
    .order('date', { ascending: false });

  const entries = data || [];
  const totalEntries = entries.length;
  const totalHours = entries.reduce((sum, e) => sum + (e.hours_worked || 0), 0);
  
  // Collect unique skills
  const skillsSet = new Set<string>();
  entries.forEach(e => {
    if (e.skills_learned) {
      e.skills_learned.forEach((s: string) => skillsSet.add(s));
    }
  });

  // Calculate current streak (consecutive days)
  let currentStreak = 0;
  if (entries.length > 0) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < entries.length; i++) {
      const entryDate = new Date(entries[i].date);
      entryDate.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - i);
      
      if (entryDate.getTime() === expectedDate.getTime()) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  return {
    totalEntries,
    totalHours,
    skillsLearned: Array.from(skillsSet),
    currentStreak,
  };
}
