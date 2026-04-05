import supabase from '@/lib/supabase';
import type { Assignment, Submission, ApiResponse } from '@/types';

export async function createAssignment(
  data: Omit<Assignment, 'id' | 'created_at' | 'faculty'>
): Promise<ApiResponse<Assignment>> {
  const { data: assignment, error } = await supabase
    .from('assignments')
    .insert(data)
    .select()
    .single();

  return { data: assignment, error: error?.message || null, success: !error };
}

export async function getAssignmentsByFaculty(
  facultyId: string
): Promise<ApiResponse<Assignment[]>> {
  const { data, error } = await supabase
    .from('assignments')
    .select('*')
    .eq('faculty_id', facultyId)
    .order('created_at', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function createSubmission(
  data: Omit<Submission, 'id' | 'submitted_at' | 'assignment' | 'student'>
): Promise<ApiResponse<Submission>> {
  const { data: submission, error } = await supabase
    .from('submissions')
    .insert(data)
    .select()
    .single();

  return { data: submission, error: error?.message || null, success: !error };
}

export async function getSubmissionsByAssignment(
  assignmentId: string
): Promise<ApiResponse<Submission[]>> {
  const { data, error } = await supabase
    .from('submissions')
    .select('*, student:users!student_id(*)')
    .eq('assignment_id', assignmentId)
    .order('submitted_at', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function gradeSubmission(
  id: string,
  grade: string,
  feedback: string
): Promise<ApiResponse<Submission>> {
  const { data, error } = await supabase
    .from('submissions')
    .update({ grade, feedback })
    .eq('id', id)
    .select()
    .single();

  return { data, error: error?.message || null, success: !error };
}
