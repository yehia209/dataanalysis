'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge, ProgressBar } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth-store';
import {
  BookOpen,
  Clock,
  TrendingUp,
  Target,
  CheckCircle,
  ArrowLeft,
  PlayCircle,
  Award,
  Flame,
} from 'lucide-react';

const learningStats = [
  { label: 'الدروس المكتملة', value: '12', icon: CheckCircle, color: 'text-green-400' },
  { label: 'أيام التعلم المتتالية', value: '5', icon: Flame, color: 'text-orange-400' },
  { label: 'المشاريع المقدمة', value: '2', icon: Target, color: 'text-blue-400' },
  { label: 'النقاط', value: '450', icon: Award, color: 'text-yellow-400' },
];

const recentCourses = [
  { title: 'مقدمة في تحليل البيانات', progress: 100, lessons: '2/2' },
  { title: 'عقلية المحلل', progress: 50, lessons: '1/2' },
  { title: 'تنظيف البيانات', progress: 33, lessons: '1/3' },
];

export default function StudentDashboard() {
  const { user } = useAuthStore();

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          مرحباً، {user?.full_name || 'طالب'}
        </h1>
        <p className="text-gray-400">تابع تقدمك في رحلة تعلم تحليل البيانات</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {learningStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard>
                <div className="flex items-center gap-3">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-gray-400">{stat.label}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Recent Courses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <GlassCard className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">آخر الكورسات</h2>
            <Link href="/dashboard/student/courses">
              <Button variant="ghost" size="sm">
                عرض الكل
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {recentCourses.map((course) => (
              <div key={course.title} className="glass p-4 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-white">{course.title}</h3>
                  <span className="text-xs text-gray-400">{course.lessons} دروس</span>
                </div>
                <ProgressBar value={course.progress} size="sm" />
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid md:grid-cols-2 gap-4"
      >
        <Link href="/courses">
          <GlassCard hover>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-bold text-white">تصفح الكورسات</h3>
                <p className="text-sm text-gray-400">استمر في رحلة التعلم</p>
              </div>
            </div>
          </GlassCard>
        </Link>
        <Link href="/dashboard/student/projects">
          <GlassCard hover>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                <Target className="w-7 h-7 text-green-400" />
              </div>
              <div>
                <h3 className="font-bold text-white">المشاريع العملية</h3>
                <p className="text-sm text-gray-400">طبّق ما تعلمته</p>
              </div>
            </div>
          </GlassCard>
        </Link>
      </motion.div>
    </div>
  );
}