'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/glass-card';
import { ProgressBar } from '@/components/ui/data-display';
import { useAuthStore } from '@/store/auth-store';
import { BookOpen, CheckCircle, Award, Flame, Target } from 'lucide-react';

const stats = [
  { label: 'الدروس المكتملة', value: '12', icon: CheckCircle, color: 'text-green-400' },
  { label: 'أيام التعلم', value: '5', icon: Flame, color: 'text-orange-400' },
  { label: 'المشاريع', value: '2', icon: Target, color: 'text-blue-400' },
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
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">مرحباً، {user?.full_name || 'طالب'}</h1>
        <p className="text-gray-400">تابع تقدمك في رحلة تعلم تحليل البيانات</p>
      </motion.div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => { const Icon = s.icon; return (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <GlassCard><div className="flex items-center gap-3"><Icon className={`w-8 h-8 ${s.color}`} /><div><p className="text-2xl font-bold text-white">{s.value}</p><p className="text-xs text-gray-400">{s.label}</p></div></div></GlassCard>
          </motion.div>
        );})}
      </div>
      <GlassCard className="mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">آخر الكورسات</h2>
          <Link href="/dashboard/student/courses"><span className="text-sm text-indigo-400 hover:text-indigo-300">عرض الكل</span></Link>
        </div>
        <div className="space-y-4">{recentCourses.map(c => (
          <div key={c.title} className="glass p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2"><h3 className="text-sm font-medium text-white">{c.title}</h3><span className="text-xs text-gray-400">{c.lessons}</span></div>
            <ProgressBar value={c.progress} size="sm" />
          </div>
        ))}</div>
      </GlassCard>
    </div>
  );
}
