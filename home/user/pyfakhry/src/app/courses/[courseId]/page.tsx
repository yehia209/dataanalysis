'use client';

import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge, ProgressBar } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import {
  BookOpen,
  Clock,
  ChevronLeft,
  PlayCircle,
  CheckCircle,
  Lock,
  FileText,
  BarChart3,
  ArrowLeft,
} from 'lucide-react';

const courseContent: Record<string, {
  title: string;
  description: string;
  icon: any;
  color: string;
  chapters: {
    title: string;
    lessons: { id: string; title: string; duration: string; isFree?: boolean }[];
  }[];
}> = {
  'introduction-to-data-analysis': {
    title: 'مقدمة في تحليل البيانات',
    description: 'أساسيات تحليل البيانات، أنواعها، ومصادرها المختلفة. هذا الكورس هو بوابتك لعالم تحليل البيانات.',
    icon: BarChart3,
    color: 'from-blue-500/20 to-cyan-500/20',
    chapters: [
      {
        title: 'أساسيات تحليل البيانات',
        lessons: [
          { id: '01-what-is-data-analysis', title: 'ما هو تحليل البيانات؟', duration: '30 دقيقة', isFree: true },
          { id: '02-data-types-sources', title: 'أنواع البيانات ومصادرها', duration: '30 دقيقة' },
        ],
      },
    ],
  },
  'analyst-mindset': {
    title: 'عقلية المحلل',
    description: 'التفكير النقدي، فهم السياق التجاري، واتخاذ القرارات المبنية على البيانات.',
    icon: BarChart3,
    color: 'from-purple-500/20 to-pink-500/20',
    chapters: [
      {
        title: 'عقلية تحليل البيانات',
        lessons: [
          { id: '01-critical-thinking', title: 'التفكير النقدي في تحليل البيانات', duration: '30 دقيقة', isFree: true },
          { id: '02-business-context', title: 'فهم السياق التجاري', duration: '30 دقيقة' },
        ],
      },
    ],
  },
  'data-cleaning': {
    title: 'تنظيف البيانات',
    description: 'التعامل مع القيم المفقودة، التكرارات، والقيم الشاذة. 80% من عمل محلل البيانات هو تنظيف البيانات.',
    icon: BarChart3,
    color: 'from-green-500/20 to-emerald-500/20',
    chapters: [
      {
        title: 'تنظيف البيانات',
        lessons: [
          { id: '01-why-clean-data', title: 'لماذا ننظف البيانات؟', duration: '30 دقيقة', isFree: true },
          { id: '02-handling-missing-values', title: 'التعامل مع القيم المفقودة', duration: '30 دقيقة' },
          { id: '03-outliers-duplicates', title: 'التعامل مع التكرارات والقيم الشاذة', duration: '30 دقيقة' },
        ],
      },
    ],
  },
  'pandas-basics': {
    title: 'أساسيات Pandas',
    description: 'Series, DataFrame, قراءة وكتابة البيانات باستخدام مكتبة Pandas في Python.',
    icon: BarChart3,
    color: 'from-orange-500/20 to-amber-500/20',
    chapters: [
      {
        title: 'Pandas',
        lessons: [
          { id: '01-series-dataframes', title: 'Series و DataFrames', duration: '45 دقيقة', isFree: true },
          { id: '02-reading-writing', title: 'قراءة وكتابة البيانات', duration: '45 دقيقة' },
        ],
      },
    ],
  },
  'groupby': {
    title: 'GroupBy',
    description: 'التجميع والتحليل حسب الفئات باستخدام Pandas GroupBy.',
    icon: BarChart3,
    color: 'from-red-500/20 to-rose-500/20',
    chapters: [
      {
        title: 'GroupBy',
        lessons: [
          { id: '01-groupby-basics', title: 'أساسيات GroupBy', duration: '30 دقيقة', isFree: true },
          { id: '02-aggregations', title: 'التجميعات المتقدمة', duration: '30 دقيقة' },
        ],
      },
    ],
  },
  'data-visualization': {
    title: 'تصور البيانات',
    description: 'مبادئ التصور البياني، إنشاء الرسوم البيانية باستخدام Matplotlib و Seaborn.',
    icon: BarChart3,
    color: 'from-indigo-500/20 to-violet-500/20',
    chapters: [
      {
        title: 'التصور البياني',
        lessons: [
          { id: '01-visualization-principles', title: 'مبادئ التصور البياني', duration: '45 دقيقة', isFree: true },
          { id: '02-matplotlib-seaborn', title: 'Matplotlib و Seaborn', duration: '45 دقيقة' },
        ],
      },
    ],
  },
  'dashboards': {
    title: 'لوحات البيانات',
    description: 'تصميم Dashboards احترافية باستخدام Power BI و Tableau.',
    icon: BarChart3,
    color: 'from-yellow-500/20 to-orange-500/20',
    chapters: [
      {
        title: 'لوحات البيانات',
        lessons: [
          { id: '01-dashboard-design', title: 'مبادئ تصميم Dashboards', duration: '45 دقيقة', isFree: true },
          { id: '02-power-bi-tableau', title: 'Power BI و Tableau', duration: '45 دقيقة' },
        ],
      },
    ],
  },
  'storytelling-with-data': {
    title: 'سرد القصص بالبيانات',
    description: 'فن السرد القصصي باستخدام البيانات والتصورات. حوّل الأرقام إلى قصص مؤثرة.',
    icon: BarChart3,
    color: 'from-teal-500/20 to-cyan-500/20',
    chapters: [
      {
        title: 'سرد القصص',
        lessons: [
          { id: '01-narrative-structure', title: 'هيكلة السرد القصصي', duration: '30 دقيقة', isFree: true },
          { id: '02-visual-storytelling', title: 'سرد القصص بصرياً', duration: '30 دقيقة' },
        ],
      },
    ],
  },
};

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const course = courseContent[courseId];

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <GlassCard className="p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">الكورس غير موجود</h2>
          <Link href="/courses">
            <Button variant="secondary">العودة للكورسات</Button>
          </Link>
        </GlassCard>
      </div>
    );
  }

  const totalLessons = course.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
  const Icon = course.icon;

  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/courses" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            العودة للكورسات
          </Link>
        </motion.div>

        {/* Course Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard glow className="p-8 md:p-10 mb-8">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-6`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{course.title}</h1>
            <p className="text-lg text-gray-300 mb-6">{course.description}</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                {totalLessons} درس
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-indigo-400" />
                {totalLessons * 30} دقيقة
              </span>
            </div>
          </GlassCard>
        </motion.div>

        {/* Chapters & Lessons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {course.chapters.map((chapter, chIndex) => (
            <GlassCard key={chIndex} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 text-sm font-bold">
                    {chIndex + 1}
                  </div>
                  <h2 className="text-lg font-bold text-white">{chapter.title}</h2>
                </div>
                <Badge variant="default" size="sm">
                  {chapter.lessons.length} دروس
                </Badge>
              </div>

              <div className="space-y-2">
                {chapter.lessons.map((lesson, lIndex) => (
                  <Link
                    key={lesson.id}
                    href={`/courses/${courseId}/${course.chapters[0].title.toLowerCase().replace(/\s+/g, '-')}/${lesson.id}`}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + lIndex * 0.05 }}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-indigo-500/10 transition-all">
                        <PlayCircle className="w-4 h-4 text-gray-400 group-hover:text-indigo-400 transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors truncate">
                          {lesson.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {lesson.isFree && (
                          <Badge variant="success" size="sm">مجاني</Badge>
                        )}
                        <span className="text-xs text-gray-500">{lesson.duration}</span>
                        <ChevronLeft className="w-4 h-4 text-gray-500 group-hover:text-indigo-400 transition-colors" />
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </div>
  );
}