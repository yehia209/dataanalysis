-- PyFakhry Complete PostgreSQL Schema
CREATE TYPE user_role AS ENUM ('admin', 'student');
CREATE TYPE lesson_status AS ENUM ('not_started', 'in_progress', 'completed');
CREATE TYPE difficulty_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE submission_status AS ENUM ('draft', 'submitted', 'reviewed', 'approved');

CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL UNIQUE,
  full_name VARCHAR(255) NOT NULL,
  role user_role NOT NULL DEFAULT 'student',
  avatar_url TEXT, bio TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ
);

CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL, slug VARCHAR(255) NOT NULL UNIQUE,
  description TEXT NOT NULL, long_description TEXT, thumbnail_url TEXT,
  category VARCHAR(100), difficulty difficulty_level NOT NULL DEFAULT 'beginner',
  duration_hours NUMERIC(5,1) DEFAULT 0, chapter_count INT DEFAULT 0, lesson_count INT DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT false, order_index INT NOT NULL DEFAULT 0,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ
);

CREATE TABLE chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL, description TEXT,
  order_index INT NOT NULL DEFAULT 0, lesson_count INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ
);

CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL, slug VARCHAR(255) NOT NULL, objective TEXT,
  content_path TEXT, duration_minutes INT DEFAULT 30, order_index INT NOT NULL DEFAULT 0,
  is_free BOOLEAN DEFAULT false, is_published BOOLEAN DEFAULT true,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ
);

CREATE TABLE lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  status lesson_status NOT NULL DEFAULT 'not_started',
  score NUMERIC(5,2), completed_at TIMESTAMPTZ, time_spent_seconds INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ,
  UNIQUE(user_id, lesson_id)
);

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL, slug VARCHAR(255) NOT NULL UNIQUE,
  description TEXT NOT NULL, long_description TEXT,
  difficulty difficulty_level NOT NULL DEFAULT 'beginner', category VARCHAR(100),
  dataset_description TEXT, dataset_url TEXT, tools_used TEXT[] DEFAULT '{}',
  business_scenario TEXT, deliverables TEXT[] DEFAULT '{}',
  is_published BOOLEAN NOT NULL DEFAULT false, order_index INT NOT NULL DEFAULT 0,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ
);

CREATE TABLE project_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  submission_url TEXT, dashboard_url TEXT, notes TEXT,
  status submission_status NOT NULL DEFAULT 'draft',
  feedback TEXT, score NUMERIC(5,2),
  submitted_at TIMESTAMPTZ, reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL, description TEXT NOT NULL,
  icon VARCHAR(50), category VARCHAR(100),
  criteria JSONB DEFAULT '{}', points INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id), event_type VARCHAR(100) NOT NULL,
  event_data JSONB DEFAULT '{}', session_id VARCHAR(100), page_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Admins view all users" ON users FOR SELECT USING (EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'));
CREATE POLICY "Anyone can view published courses" ON courses FOR SELECT USING (is_published = true OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin'));
CREATE POLICY "Users manage own progress" ON lesson_progress FOR ALL USING (auth.uid() = user_id);

-- Triggers
CREATE OR REPLACE FUNCTION handle_new_user() RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO users (id, email, full_name, role)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email), 'student');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Seed achievements
INSERT INTO achievements (title, description, icon, category, criteria, points) VALUES
  ('First Steps', 'أكمل أول درس', 'Footprints', 'Learning', '{"lessons_completed": 1}', 10),
  ('Quick Learner', 'أكمل 5 دروس', 'Zap', 'Learning', '{"lessons_completed": 5}', 50),
  ('Dedicated Analyst', 'أكمل 20 درس', 'Award', 'Learning', '{"lessons_completed": 20}', 200),
  ('Course Complete', 'أكمل كورس كامل', 'Trophy', 'Learning', '{"courses_completed": 1}', 100),
  ('Data Cleaner', 'أكمل كورس تنظيف البيانات', 'Droplets', 'Skills', '{"course_id": "data-cleaning"}', 50),
  ('Storyteller', 'أكمل كورس سرد القصص', 'BookOpen', 'Skills', '{"course_id": "storytelling-with-data"}', 75),
  ('Project Master', 'قدم أول مشروع', 'FolderKanban', 'Projects', '{"projects_submitted": 1}', 100);
