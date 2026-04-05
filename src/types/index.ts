// ===========================================
// Campus2Career - Core Type Definitions
// ===========================================

export type UserRole = 'student' | 'company' | 'faculty';

export interface UserProfile {
  id: string;
  firebase_uid: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  phone?: string;
  bio?: string;
  // Student fields
  university?: string;
  degree?: string;
  graduation_year?: number;
  skills?: string[];
  resume_url?: string;
  cgpa?: number;
  // Company fields
  company_name?: string;
  industry?: string;
  website?: string;
  company_size?: string;
  location?: string;
  logo_url?: string;
  // Faculty fields
  department?: string;
  designation?: string;
  specialization?: string;
  created_at: string;
  updated_at: string;
}

export interface StudentProfile extends UserProfile {
  role: 'student';
  university?: string;
  degree?: string;
  graduation_year?: number;
  skills?: string[];
  resume_url?: string;
  cgpa?: number;
}

export interface CompanyProfile extends UserProfile {
  role: 'company';
  company_name?: string;
  industry?: string;
  website?: string;
  company_size?: string;
  location?: string;
  logo_url?: string;
}

export interface FacultyProfile extends UserProfile {
  role: 'faculty';
  department?: string;
  university?: string;
  designation?: string;
  specialization?: string;
}

export type InternshipStatus = 'active' | 'closed' | 'draft';
export type InternshipType = 'remote' | 'onsite' | 'hybrid';

export interface Internship {
  id: string;
  company_id: string;
  title: string;
  description: string;
  requirements: string[];
  skills_required: string[];
  type: InternshipType;
  location?: string;
  stipend_min?: number;
  stipend_max?: number;
  duration_months: number;
  start_date: string;
  application_deadline: string;
  max_applicants?: number;
  status: InternshipStatus;
  created_at: string;
  updated_at: string;
  company?: CompanyProfile;
}

export type ApplicationStatus = 'pending' | 'reviewed' | 'shortlisted' | 'accepted' | 'rejected' | 'withdrawn';

export interface Application {
  id: string;
  internship_id: string;
  student_id: string;
  cover_letter?: string;
  resume_url?: string;
  status: ApplicationStatus;
  applied_at: string;
  updated_at: string;
  internship?: Internship;
  student?: StudentProfile;
}

export type AssignmentStatus = 'active' | 'completed' | 'overdue';

export interface Assignment {
  id: string;
  faculty_id: string;
  student_id?: string;
  title: string;
  description: string;
  due_date: string;
  max_score?: number;
  status: AssignmentStatus;
  created_at: string;
  faculty?: FacultyProfile;
  student?: StudentProfile;
}

export interface Submission {
  id: string;
  assignment_id: string;
  student_id: string;
  file_url?: string;
  content?: string;
  grade?: string;
  feedback?: string;
  submitted_at: string;
  assignment?: Assignment;
  student?: StudentProfile;
}

export interface LogbookEntry {
  id: string;
  student_id: string;
  internship_id?: string;
  date: string;
  title: string;
  description: string;
  hours_worked: number;
  skills_learned?: string[];
  created_at: string;
}

export type NotificationType = 'application_update' | 'new_internship' | 'assignment_alert' | 'system' | 'message';

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  is_read: boolean;
  action_url?: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ResumeAnalysis {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  keywords_missing: string[];
}

export interface SkillGap {
  skill: string;
  current_level: number;
  required_level: number;
  resources: string[];
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}
