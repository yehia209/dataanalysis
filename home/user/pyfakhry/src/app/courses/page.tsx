'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  BookOpen,
  Clock,
  BarChart3,
  ChevronLeft,
  PlayCircle,
  GraduationCap,
  TrendingUp,
  Database,
  LineChart,
  Palette,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useCourseStore } from '@/store/course-store';
import { useEffect } from 'react';

const courseData = [
  {
    id: 'introduction-to-data-analysis',
    title: 'مقدمة في تحليل البيانات',
    description: 'أساسيات تحليل البيانات، أنواعها، ومصادرها المختلفة',
    lessons: 2,
    duration: '60 دقيقة',
    icon: BarChart3,
    color: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-blue-400',
    difficulty: 'مبتدئ',
  },
  {
    id: 'analyst-mindset',
    title: 'عقلية المحلل',
    description: 'التفكير النقدي، فهم السياق التجاري، واتخاذ القرارات المبنية على البيانات',
    lessons: 2,
    duration: '60 دقيقة',
    icon: TrendingUp,
    color: 'from-purple-500/20 to-pink-500/20',
    iconColor: 'text-purple-400',
    difficulty: 'مبتدئ',
  },
  {
    id: 'data-cleaning',
    title: 'تنظيف البيانات',
    description: 'التعامل مع القيم المفقودة، التكرارات، والقيم الشاذة',
    lessons: 3,
    duration: '90 دقيقة',
    icon: Database,
    color: 'from-green-500/20 to-emerald-500/20',
    iconColor: 'text-green-400',
    difficulty: 'مبتدئ',
  },
  {
    id: 'pandas-basics',
    title: 'أساسيات Pandas',
    description: 'Series, DataFrame, قراءة وكتابة البيانات',
    lessons: 2,
    duration: '90 دقيقة',
    icon: LineChart,
    color: 'from-orange-500/20 to-amber-500/20',
    iconColor: 'text-orange-400',
    difficulty: 'مبتدئ',
  },
  {
    id: 'groupby',
    title: 'GroupBy',
    description: 'التجميع والتحليل حسب الفئات باستخدام Pandas',
    lessons: 2,
    duration: '60 دقيقة',
    icon: GraduationCap,
    color: 'from-red-500/20 to-rose-500/20',
    iconColor: 'text-red-400',
    difficulty: 'متوسط',
  },
  {
    id: 'data-visualization',
    title: 'تصور البيانات',
    description: 'مبادئ التصور البياني، Matplotlib و Seaborn',
    lessons: 2,
    duration: '90 دقيقة',
    icon: Palette,
    color: 'from-indigo-500/20 to-violet-500/20',
    iconColor: 'text-indigo-400',
    difficulty: 'متوسط',
  },
  {
    id: 'dashboards',
    title: 'لوحات البيانات',
    description: 'تصميم Dashboards احترافية باستخدام Power BI و Tableau',
    lessons: 2,
    duration: '90 دقيقة',
    icon: BarChart3,
    color: 'from-yellow-500/20 to-orange-500/20',
    iconColor: 'text-yellow-400',
    difficulty: 'متوسط',
  },
  {
    id: 'storytelling-with-data',
    title: 'سرد القصص بالبيانات',
    description: 'فن السرد القصصي باستخدام البيانات والتصورات',
    lessons: 2,
    duration: '60 دقيقة',
    icon: MessageCircle,
    color: 'from-teal-500/20 to-cyan-500/20',
    iconColor: 'text-teal-400',
    difficulty: 'متقدم',
  },
];

export default function CoursesPage() {
  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge variant="gradient" size="md" className="mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            8 كورسات متكاملة
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">مسارات التعلم</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            رحلة متكاملة من الأساسيات إلى الاحتراف في تحليل البيانات
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={{
            animate: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {courseData.map((course, i) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/courses/${course.id}`}>
                  <GlassCard hover glow className="h-full flex flex-col">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${course.iconColor}`} />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="default" size="sm">{course.difficulty}</Badge>
                      </div>
                      <h3 className="font-bold text-white text-lg mb-2">{course.title}</h3>
                      <p className="text-sm text-gray-400 leading-relaxed mb-4">{course.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <PlayCircle className="w-3.5 h-3.5" />
                          {course.lessons} دروس
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {course.duration}
                        </span>
                      </div>
                      <ChevronLeft className="w-4 h-4 text-indigo-400" />
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Learning Path Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <GlassCard className="p-8 text-center">
            <GraduationCap className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">مسار التعلم المقترح</h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              ننصحك بالبدء بالترتيب من الأعلى للأسفل. كل كورس يبني على ما قبله لتضمن فهماً متكاملاً لتحليل البيانات.
            </p>
            <Link href="/auth/signup">
              <Button glow>ابدأ رحلة التعلم الآن</Button>
            </Link>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}