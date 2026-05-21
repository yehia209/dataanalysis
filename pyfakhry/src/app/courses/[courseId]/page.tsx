'use client';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { BookOpen, Clock, ChevronLeft, PlayCircle, ArrowLeft } from 'lucide-react';

const courseContent: Record<string, { title: string; desc: string; chapters: { title: string; lessons: { id: string; title: string; duration: string; isFree?: boolean }[] }[] }> = {
  'introduction-to-data-analysis': {
    title: 'مقدمة في تحليل البيانات', desc: 'أساسيات تحليل البيانات وأنواعها ومصادرها.',
    chapters: [{ title: 'أساسيات تحليل البيانات', lessons: [
      { id: '01-what-is-data-analysis', title: 'ما هو تحليل البيانات؟', duration: '30 د', isFree: true },
      { id: '02-data-types-sources', title: 'أنواع البيانات ومصادرها', duration: '30 د' },
    ]}],
  },
  'analyst-mindset': {
    title: 'عقلية المحلل', desc: 'التفكير النقدي وفهم السياق التجاري.',
    chapters: [{ title: 'عقلية تحليل البيانات', lessons: [
      { id: '01-critical-thinking', title: 'التفكير النقدي في تحليل البيانات', duration: '30 د', isFree: true },
      { id: '02-business-context', title: 'فهم السياق التجاري', duration: '30 د' },
    ]}],
  },
  'data-cleaning': {
    title: 'تنظيف البيانات', desc: 'التعامل مع القيم المفقودة والتكرارات والقيم الشاذة.',
    chapters: [{ title: 'تنظيف البيانات', lessons: [
      { id: '01-why-clean-data', title: 'لماذا ننظف البيانات؟', duration: '30 د', isFree: true },
      { id: '02-handling-missing-values', title: 'التعامل مع القيم المفقودة', duration: '30 د' },
      { id: '03-outliers-duplicates', title: 'التعامل مع التكرارات والقيم الشاذة', duration: '30 د' },
    ]}],
  },
  'pandas-basics': {
    title: 'أساسيات Pandas', desc: 'Series, DataFrame, قراءة وكتابة البيانات.',
    chapters: [{ title: 'Pandas', lessons: [
      { id: '01-series-dataframes', title: 'Series و DataFrames', duration: '45 د', isFree: true },
      { id: '02-reading-writing', title: 'قراءة وكتابة البيانات', duration: '45 د' },
    ]}],
  },
  'groupby': {
    title: 'GroupBy', desc: 'التجميع والتحليل حسب الفئات.',
    chapters: [{ title: 'GroupBy', lessons: [
      { id: '01-groupby-basics', title: 'أساسيات GroupBy', duration: '30 د', isFree: true },
      { id: '02-aggregations', title: 'التجميعات المتقدمة', duration: '30 د' },
    ]}],
  },
  'data-visualization': {
    title: 'تصور البيانات', desc: 'مبادئ التصور البياني و Matplotlib و Seaborn.',
    chapters: [{ title: 'التصور البياني', lessons: [
      { id: '01-visualization-principles', title: 'مبادئ التصور البياني', duration: '45 د', isFree: true },
      { id: '02-matplotlib-seaborn', title: 'Matplotlib و Seaborn', duration: '45 د' },
    ]}],
  },
  'dashboards': {
    title: 'لوحات البيانات', desc: 'تصميم Dashboards باستخدام Power BI و Tableau.',
    chapters: [{ title: 'لوحات البيانات', lessons: [
      { id: '01-dashboard-design', title: 'مبادئ تصميم Dashboards', duration: '45 د', isFree: true },
      { id: '02-power-bi-tableau', title: 'Power BI و Tableau', duration: '45 د' },
    ]}],
  },
  'storytelling-with-data': {
    title: 'سرد القصص بالبيانات', desc: 'فن السرد القصصي باستخدام البيانات والتصورات.',
    chapters: [{ title: 'سرد القصص', lessons: [
      { id: '01-narrative-structure', title: 'هيكلة السرد القصصي', duration: '30 د', isFree: true },
      { id: '02-visual-storytelling', title: 'سرد القصص بصرياً', duration: '30 د' },
    ]}],
  },
};

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const course = courseContent[courseId];

  if (!course) return (
    <div className="min-h-screen flex items-center justify-center">
      <GlassCard className="p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">الكورس غير موجود</h2>
        <Link href="/courses"><Button variant="secondary">العودة للكورسات</Button></Link>
      </GlassCard>
    </div>
  );

  const totalLessons = course.chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-8">
          <Link href="/courses" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"><ArrowLeft className="w-4 h-4" />العودة للكورسات</Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard glow className="p-8 md:p-10 mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{course.title}</h1>
            <p className="text-lg text-gray-300 mb-6">{course.desc}</p>
            <div className="flex gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1"><BookOpen className="w-4 h-4 text-indigo-400" />{totalLessons} درس</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-indigo-400" />{totalLessons * 30} دقيقة</span>
            </div>
          </GlassCard>
        </motion.div>
        <div className="space-y-6">
          {course.chapters.map((chapter, chIndex) => (
            <GlassCard key={chIndex} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 text-sm font-bold">{chIndex + 1}</div>
                  <h2 className="text-lg font-bold text-white">{chapter.title}</h2>
                </div>
                <Badge variant="default" size="sm">{chapter.lessons.length} دروس</Badge>
              </div>
              <div className="space-y-2">
                {chapter.lessons.map((lesson, lIndex) => (
                  <Link key={lesson.id} href={`/courses/${courseId}/${chapter.title.replace(/\s+/g, '-')}/${lesson.id}`}>
                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all group">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-indigo-500/10"><PlayCircle className="w-4 h-4 text-gray-400 group-hover:text-indigo-400" /></div>
                      <div className="flex-1"><p className="text-sm font-medium text-gray-200 group-hover:text-white truncate">{lesson.title}</p></div>
                      <div className="flex items-center gap-3">
                        {lesson.isFree && <Badge variant="success" size="sm">مجاني</Badge>}
                        <span className="text-xs text-gray-500">{lesson.duration}</span>
                        <ChevronLeft className="w-4 h-4 text-gray-500 group-hover:text-indigo-400" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
