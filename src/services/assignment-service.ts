import supabase from '@/lib/supabase';
import type { Assignment, AssignmentStatus, Submission, ApiResponse } from '@/types';

// =====================
// ASSIGNMENT OPERATIONS
// =====================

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

export async function getAssignmentById(id: string): Promise<ApiResponse<Assignment>> {
  const { data, error } = await supabase
    .from('assignments')
    .select('*, faculty:users!faculty_id(*)')
    .eq('id', id)
    .single();

  return { data, error: error?.message || null, success: !error };
}

export async function getAssignmentsByFaculty(
  facultyId: string,
  status?: AssignmentStatus
): Promise<ApiResponse<Assignment[]>> {
  let query = supabase
    .from('assignments')
    .select('*')
    .eq('faculty_id', facultyId);

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function getAssignmentsByStudent(
  studentId: string,
  status?: AssignmentStatus
): Promise<ApiResponse<Assignment[]>> {
  let query = supabase
    .from('assignments')
    .select('*, faculty:users!faculty_id(*)')
    .eq('student_id', studentId);

  if (status) {
    query = query.eq('status', status);
  }

  const { data, error } = await query.order('due_date', { ascending: true });

  return { data: data || [], error: error?.message || null, success: !error };
}

export async function updateAssignment(
  id: string,
  updates: Partial<Assignment>
): Promise<ApiResponse<Assignment>> {
  const { data, error } = await supabase
    .from('assignments')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  return { data, error: error?.message || null, success: !error };
}

export async function updateAssignmentStatus(
  id: string,
  status: AssignmentStatus
): Promise<ApiResponse<Assignment>> {
  return updateAssignment(id, { status });
}

export async function deleteAssignment(id: string): Promise<ApiResponse<null>> {
  const { error } = await supabase.from('assignments').delete().eq('id', id);
  return { data: null, error: error?.message || null, success: !error };
}

// =====================
// SUBMISSION OPERATIONS
// =====================

export async function createSubmission(
  data: Omit<Submission, 'id' | 'submitted_at' | 'assignment' | 'student'>
): Promise<ApiResponse<Submission>> {
  const { data: submission, error } = await supabase
    .from('submissions')
    .insert(data)
    .select()
    .single();

  // Also update the assignment status to completed
  if (submission && !error) {
    await updateAssignmentStatus(data.assignment_id, 'completed');
  }

  return { data: submission, error: error?.message || null, success: !error };
}

export async function getSubmissionById(id: string): Promise<ApiResponse<Submission>> {
  const { data, error } = await supabase
    .from('submissions')
    .select('*, assignment:assignments(*), student:users!student_id(*)')
    .eq('id', id)
    .single();

  return { data, error: error?.message || null, success: !error };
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

export async function getSubmissionsByStudent(
  studentId: string
): Promise<ApiResponse<Submission[]>> {
  const { data, error } = await supabase
    .from('submissions')
    .select('*, assignment:assignments(*, faculty:users!faculty_id(*))')
    .eq('student_id', studentId)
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

export async function checkExistingSubmission(
  studentId: string,
  assignmentId: string
): Promise<ApiResponse<Submission | null>> {
  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .eq('student_id', studentId)
    .eq('assignment_id', assignmentId)
    .single();

  if (error && error.code !== 'PGRST116') {
    return { data: null, error: error.message, success: false };
  }

  return { data: data || null, error: null, success: true };
}
