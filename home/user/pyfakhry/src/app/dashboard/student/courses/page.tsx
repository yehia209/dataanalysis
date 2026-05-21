'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge, ProgressBar } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { BookOpen, Clock, PlayCircle, ChevronLeft, BarChart3 } from 'lucide-react';

const enrolledCourses = [
  { id: 'introduction-to-data-analysis', title: 'مقدمة في تحليل البيانات', progress: 100, lessons: '2/2', status: 'مكتمل', icon: BarChart3 },
  { id: 'analyst-mindset', title: 'عقلية المحلل', progress: 50, lessons: '1/2', status: 'قيد التقدم', icon: BarChart3 },
  { id: 'data-cleaning', title: 'تنظيف البيانات', progress: 33, lessons: '1/3', status: 'قيد التقدم', icon: BarChart3 },
];

export default function StudentCoursesPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">كورساتي</h1>
        <p className="text-gray-400">تابع تقدمك في الكورسات المسجلة</p>
      </div>

      <div className="space-y-4">
        {enrolledCourses.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link href={`/courses/${course.id}`}>
              <GlassCard hover>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <course.icon className="w-7 h-7 text-indigo-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-white">{course.title}</h3>
                      <Badge variant={course.status === 'مكتمل' ? 'success' : 'info'} size="sm">{course.status}</Badge>
                    </div>
                    <ProgressBar value={course.progress} size="sm" />
                    <p className="text-xs text-gray-500 mt-1">{course.lessons} دروس مكتملة</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link href="/courses">
          <Button variant="secondary">تصفح المزيد من الكورسات</Button>
        </Link>
      </div>
    </div>
  );
}