// ============================================================================
// PyFakhry - Core Type Definitions
// ============================================================================

export type UserRole = 'admin' | 'student';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at?: string;
}

export interface AuthState {
  user: UserProfile | null;
  session: any | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  long_description?: string;
  thumbnail_url?: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration_hours: number;
  chapter_count: number;
  lesson_count: number;
  is_published: boolean;
  order_index: number;
  created_at: string;
  updated_at?: string;
}

export interface Chapter {
  id: string;
  course_id: string;
  title: string;
  description?: string;
  order_index: number;
  lesson_count: number;
  created_at: string;
}

export interface Lesson {
  id: string;
  chapter_id: string;
  course_id: string;
  title: string;
  slug: string;
  objective: string;
  content_path: string;
  duration_minutes: number;
  order_index: number;
  is_free: boolean;
  is_published: boolean;
  tags: string[];
  created_at: string;
  updated_at?: string;
}

export type LessonStatus = 'not_started' | 'in_progress' | 'completed';

export interface LessonProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  status: LessonStatus;
  score?: number;
  completed_at?: string;
  time_spent_seconds: number;
  created_at: string;
  updated_at?: string;
}

export interface CourseProgress {
  course_id: string;
  total_lessons: number;
  completed_lessons: number;
  progress_percentage: number;
  last_accessed?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  long_description?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  dataset_description: string;
  dataset_url?: string;
  tools_used: string[];
  business_scenario: string;
  deliverables: string[];
  is_published: boolean;
  order_index: number;
  created_at: string;
  updated_at?: string;
}

export interface ProjectSubmission {
  id: string;
  user_id: string;
  project_id: string;
  submission_url?: string;
  dashboard_url?: string;
  notes?: string;
  status: 'draft' | 'submitted' | 'reviewed' | 'approved';
  feedback?: string;
  score?: number;
  submitted_at?: string;
  reviewed_at?: string;
  created_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  criteria: Record<string, any>;
  points: number;
  created_at: string;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  earned_at: string;
  achievement?: Achievement;
}

export interface AnalyticsEvent {
  id: string;
  user_id?: string;
  event_type: string;
  event_data: Record<string, any>;
  session_id?: string;
  created_at: string;
}

export interface DashboardMetrics {
  total_users: number;
  active_users_30d: number;
  total_courses: number;
  total_lessons_completed: number;
  avg_completion_rate: number;
  total_projects_submitted: number;
  revenue_metrics?: RevenueMetrics;
}

export interface RevenueMetrics {
  total_revenue: number;
  monthly_recurring: number;
  conversion_rate: number;
  active_subscriptions: number;
}

export interface UIState {
  sidebarOpen: boolean;
  theme: 'dark' | 'light';
  isRTL: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  children?: NavItem[];
}
