export const APP_NAME = 'Campus2Career';
export const APP_TAGLINE = 'Your Career Curator';
export const APP_DESCRIPTION =
  'The bridge between academic excellence and professional success. Curate your journey with AI-matching, industry mentorship, and skill-building labs.';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  ROLE_SELECTION: '/role-selection',
  FORGOT_PASSWORD: '/forgot-password',
  ABOUT: '/about',
  CONTACT: '/contact',
  PRICING: '/pricing',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  NETWORK: '/network',
  RESOURCES: '/resources',
  MENTORSHIP: '/mentorship',
  STUDENT_DASHBOARD: '/dashboard/student',
  INTERNSHIP_MARKETPLACE: '/internships',
  INTERNSHIP_DETAIL: '/internships',
  APPLICATION_TRACKER: '/dashboard/student/applications',
  STUDENT_LOGBOOK: '/dashboard/student/logbook',
  SKILL_LAB: '/dashboard/student/skill-lab',
  COMPANY_DASHBOARD: '/dashboard/company',
  POST_INTERNSHIP: '/dashboard/company/post-internship',
  MANAGE_INTERNSHIPS: '/dashboard/company/manage',
  APPLICANT_LIST: '/dashboard/company/applicants',
  CANDIDATE_DETAILS: '/dashboard/company/applicants',
  FACULTY_DASHBOARD: '/dashboard/faculty',
  FACULTY_ASSIGNMENTS: '/dashboard/faculty/assignments',
  ASSIGN_TASKS: '/dashboard/faculty/assign-tasks',
  STUDENT_MONITOR: '/dashboard/faculty/students',
  APPROVAL_PANEL: '/dashboard/faculty/approvals',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  NOTIFICATIONS: '/notifications',
  MESSAGES: '/messages',
  AI_ASSISTANT: '/ai-assistant',
  AI_RESUME_ANALYZER: '/ai-resume-analyzer',
  HELP: '/help',
} as const;

export const STUDENT_NAV = [
  { label: 'Dashboard', href: ROUTES.STUDENT_DASHBOARD, icon: 'dashboard' },
  { label: 'Internships', href: ROUTES.INTERNSHIP_MARKETPLACE, icon: 'work' },
  { label: 'Applications', href: ROUTES.APPLICATION_TRACKER, icon: 'description' },
  { label: 'Skill Lab', href: ROUTES.SKILL_LAB, icon: 'terminal' },
  { label: 'Logbook', href: ROUTES.STUDENT_LOGBOOK, icon: 'menu_book' },
];

export const COMPANY_NAV = [
  { label: 'Dashboard', href: ROUTES.COMPANY_DASHBOARD, icon: 'dashboard' },
  { label: 'Post Internship', href: ROUTES.POST_INTERNSHIP, icon: 'add_circle' },
  { label: 'Manage', href: ROUTES.MANAGE_INTERNSHIPS, icon: 'settings' },
  { label: 'Applicants', href: ROUTES.APPLICANT_LIST, icon: 'groups' },
];

export const FACULTY_NAV = [
  { label: 'Dashboard', href: ROUTES.FACULTY_DASHBOARD, icon: 'dashboard' },
  { label: 'Assignments', href: ROUTES.FACULTY_ASSIGNMENTS, icon: 'assignment' },
  { label: 'Assign Tasks', href: ROUTES.ASSIGN_TASKS, icon: 'add_task' },
  { label: 'Students', href: ROUTES.STUDENT_MONITOR, icon: 'school' },
  { label: 'Approvals', href: ROUTES.APPROVAL_PANEL, icon: 'verified' },
];

export const POPULAR_SKILLS = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
  'Python', 'Java', 'C++', 'SQL', 'MongoDB',
  'AWS', 'Docker', 'Git', 'Figma', 'UI/UX Design',
  'Machine Learning', 'Data Analysis', 'Communication',
  'Project Management', 'Agile/Scrum',
];

export const INDUSTRIES = [
  'Technology', 'Finance', 'Healthcare', 'Education',
  'E-commerce', 'Marketing', 'Media', 'Manufacturing',
  'Consulting', 'Government', 'Non-profit', 'Other',
];
