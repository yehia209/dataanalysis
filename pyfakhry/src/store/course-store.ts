import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import type { Course, Chapter, Lesson, CourseProgress, LessonProgress } from '@/types';

interface CourseState {
  courses: Course[];
  currentCourse: Course | null;
  chapters: Chapter[];
  currentLesson: Lesson | null;
  courseProgress: Record<string, CourseProgress>;
  lessonProgress: Record<string, LessonProgress>;
  isLoading: boolean;
  error: string | null;
}

interface CourseActions {
  fetchCourses: () => Promise<void>;
  fetchCourse: (courseId: string) => Promise<void>;
  fetchChapters: (courseId: string) => Promise<void>;
  fetchCourseProgress: (userId: string, courseId: string) => Promise<void>;
  updateLessonProgress: (userId: string, lessonId: string, status: string) => Promise<void>;
  setCurrentCourse: (course: Course | null) => void;
  setCurrentLesson: (lesson: Lesson | null) => void;
}

type CourseStore = CourseState & CourseActions;

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: [], currentCourse: null, chapters: [], currentLesson: null,
  courseProgress: {}, lessonProgress: {}, isLoading: false, error: null,

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.from('courses').select('*').eq('is_published', true).order('order_index');
      if (error) throw error;
      set({ courses: data as Course[], isLoading: false });
    } catch (err: any) { set({ error: err.message, isLoading: false }); }
  },

  fetchCourse: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.from('courses').select('*').eq('id', courseId).single();
      if (error) throw error;
      set({ currentCourse: data as Course, isLoading: false });
    } catch (err: any) { set({ error: err.message, isLoading: false }); }
  },

  fetchChapters: async (courseId) => {
    try {
      const { data, error } = await supabase.from('chapters').select('*').eq('course_id', courseId).order('order_index');
      if (error) throw error;
      set({ chapters: data as Chapter[] });
    } catch (err: any) { set({ error: err.message }); }
  },

  fetchCourseProgress: async (userId, courseId) => {
    try {
      const { data: lessons } = await supabase.from('lessons').select('id').eq('course_id', courseId);
      if (!lessons) return;
      const lessonIds = lessons.map((l) => l.id);
      const { data: progress } = await supabase.from('lesson_progress').select('*').eq('user_id', userId).in('lesson_id', lessonIds);
      const completed = progress?.filter((p) => p.status === 'completed').length || 0;
      const total = lessons.length;
      set({
        courseProgress: {
          ...get().courseProgress,
          [courseId]: { course_id: courseId, total_lessons: total, completed_lessons: completed, progress_percentage: total > 0 ? Math.round((completed / total) * 100) : 0 },
        },
      });
    } catch (err: any) { set({ error: err.message }); }
  },

  updateLessonProgress: async (userId, lessonId, status) => {
    try {
      const { data: existing } = await supabase.from('lesson_progress').select('*').eq('user_id', userId).eq('lesson_id', lessonId).single();
      if (existing) {
        await supabase.from('lesson_progress').update({ status, completed_at: status === 'completed' ? new Date().toISOString() : null, updated_at: new Date().toISOString() }).eq('id', existing.id);
      } else {
        await supabase.from('lesson_progress').insert({ user_id: userId, lesson_id: lessonId, status, completed_at: status === 'completed' ? new Date().toISOString() : null });
      }
    } catch {}
  },

  setCurrentCourse: (course) => set({ currentCourse: course }),
  setCurrentLesson: (lesson) => set({ currentLesson: lesson }),
}));
