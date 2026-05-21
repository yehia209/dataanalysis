'use client';

import { useCallback } from 'react';
import { useCourseStore } from '@/store/course-store';
import { useAuthStore } from '@/store/auth-store';

export function useProgress(courseId?: string) {
  const { user } = useAuthStore();
  const {
    courseProgress,
    updateLessonProgress,
    fetchCourseProgress,
  } = useCourseStore();

  const progress = courseId ? courseProgress[courseId] : null;

  const refreshProgress = useCallback(async () => {
    if (user && courseId) {
      await fetchCourseProgress(user.id, courseId);
    }
  }, [user, courseId, fetchCourseProgress]);

  const markLessonComplete = useCallback(
    async (lessonId: string) => {
      if (user) {
        await updateLessonProgress(user.id, lessonId, 'completed');
        await refreshProgress();
      }
    },
    [user, updateLessonProgress, refreshProgress]
  );

  return {
    progress,
    refreshProgress,
    markLessonComplete,
  };
}