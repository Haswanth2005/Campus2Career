-- Run this ENTIRE script in your Supabase SQL Editor
-- Go to: https://supabase.com/dashboard → Your Project → SQL Editor → New Query

-- =============================================
-- 1. CREATE TABLES
-- =============================================

CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  firebase_uid TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL CHECK (role IN ('student', 'company', 'faculty')),
  avatar_url TEXT,
  phone TEXT,
  bio TEXT,
  -- Student fields
  university TEXT,
  degree TEXT,
  graduation_year INTEGER,
  skills TEXT[],
  resume_url TEXT,
  cgpa DECIMAL,
  -- Company fields
  company_name TEXT,
  industry TEXT,
  website TEXT,
  company_size TEXT,
  location TEXT,
  logo_url TEXT,
  -- Faculty fields
  department TEXT,
  designation TEXT,
  specialization TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.internships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  requirements TEXT[],
  skills_required TEXT[],
  type TEXT NOT NULL DEFAULT 'remote' CHECK (type IN ('remote', 'onsite', 'hybrid')),
  location TEXT,
  stipend_min INTEGER,
  stipend_max INTEGER,
  duration_months INTEGER NOT NULL DEFAULT 3,
  start_date DATE,
  application_deadline DATE,
  max_applicants INTEGER,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed', 'draft')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  internship_id UUID REFERENCES public.internships(id) ON DELETE CASCADE,
  student_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  cover_letter TEXT,
  resume_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'shortlisted', 'accepted', 'rejected', 'withdrawn')),
  applied_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(internship_id, student_id)
);

CREATE TABLE IF NOT EXISTS public.logbook_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  internship_id UUID REFERENCES public.internships(id) ON DELETE SET NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  title TEXT NOT NULL,
  description TEXT,
  hours_worked DECIMAL DEFAULT 8,
  skills_learned TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  faculty_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  student_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  due_date TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'overdue')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assignment_id UUID REFERENCES public.assignments(id) ON DELETE CASCADE,
  student_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  file_url TEXT,
  content TEXT,
  grade TEXT,
  feedback TEXT,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(assignment_id, student_id)
);

CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  action_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================
-- 2. DISABLE RLS (simplest for development)
-- =============================================

ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.internships DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.logbook_entries DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications DISABLE ROW LEVEL SECURITY;

-- =============================================
-- 3. GRANT permissions to anon and authenticated
-- =============================================

GRANT ALL ON public.users TO anon, authenticated;
GRANT ALL ON public.internships TO anon, authenticated;
GRANT ALL ON public.applications TO anon, authenticated;
GRANT ALL ON public.logbook_entries TO anon, authenticated;
GRANT ALL ON public.assignments TO anon, authenticated;
GRANT ALL ON public.submissions TO anon, authenticated;
GRANT ALL ON public.notifications TO anon, authenticated;

-- =============================================
-- 4. SEED some demo internships
-- =============================================

INSERT INTO public.internships (title, description, type, location, stipend_min, stipend_max, duration_months, skills_required, status)
VALUES
  ('Product Design Intern', 'Join our design team to shape the next generation of creative tools. Work with senior designers on real shipping products.', 'remote', 'San Francisco, CA', 3000, 4000, 3, ARRAY['Figma', 'UX Research', 'Prototyping'], 'active'),
  ('ML Research Assistant', 'Work on cutting-edge machine learning research in computer vision and NLP. Contribute to papers and production systems.', 'hybrid', 'New York, NY', 4000, 5000, 4, ARRAY['Python', 'PyTorch', 'ML Research'], 'active'),
  ('Climate Tech Analyst', 'Analyze climate data and ESG metrics to help companies reduce their carbon footprint.', 'onsite', 'Oslo, Norway', 2500, 3500, 6, ARRAY['ESG', 'Data Viz', 'Excel', 'Python'], 'active'),
  ('Frontend Engineer Intern', 'Build beautiful, performant web applications using React and TypeScript.', 'remote', 'Remote', 3500, 5000, 3, ARRAY['React', 'TypeScript', 'Next.js', 'CSS'], 'active'),
  ('Growth Marketing Intern', 'Drive user acquisition and product-led growth through creative campaigns.', 'remote', 'Remote', 2000, 3000, 3, ARRAY['SEO', 'Copywriting', 'Analytics', 'Growth'], 'active')
ON CONFLICT DO NOTHING;

-- Done! ✓
SELECT 'Schema created successfully!' as status;
