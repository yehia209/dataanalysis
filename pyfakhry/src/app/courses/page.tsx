'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { BookOpen, Clock, BarChart3, ChevronLeft, PlayCircle, Database, LineChart, Palette, MessageCircle, Sparkles, GraduationCap, TrendingUp } from 'lucide-react';

const courseData = [
  { id: 'introduction-to-data-analysis', title: 'مقدمة في تحليل البيانات', desc: 'أساسيات تحليل البيانات وأنواعها ومصادرها', lessons: 2, duration: '60 د', icon: BarChart3, color: 'from-blue-500/20 to-cyan-500/20', diff: 'مبتدئ' },
  { id: 'analyst-mindset', title: 'عقلية المحلل', desc: 'التفكير النقدي وفهم السياق التجاري', lessons: 2, duration: '60 د', icon: TrendingUp, color: 'from-purple-500/20 to-pink-500/20', diff: 'مبتدئ' },
  { id: 'data-cleaning', title: 'تنظيف البيانات', desc: 'التعامل مع القيم المفقودة والتكرارات', lessons: 3, duration: '90 د', icon: Database, color: 'from-green-500/20 to-emerald-500/20', diff: 'مبتدئ' },
  { id: 'pandas-basics', title: 'أساسيات Pandas', desc: 'Series, DataFrame, قراءة وكتابة البيانات', lessons: 2, duration: '90 د', icon: LineChart, color: 'from-orange-500/20 to-amber-500/20', diff: 'مبتدئ' },
  { id: 'groupby', title: 'GroupBy', desc: 'التجميع والتحليل حسب الفئات', lessons: 2, duration: '60 د', icon: GraduationCap, color: 'from-red-500/20 to-rose-500/20', diff: 'متوسط' },
  { id: 'data-visualization', title: 'تصور البيانات', desc: 'مبادئ التصور و Matplotlib و Seaborn', lessons: 2, duration: '90 د', icon: Palette, color: 'from-indigo-500/20 to-violet-500/20', diff: 'متوسط' },
  { id: 'dashboards', title: 'لوحات البيانات', desc: 'تصميم Dashboards بـ Power BI و Tableau', lessons: 2, duration: '90 د', icon: BarChart3, color: 'from-yellow-500/20 to-orange-500/20', diff: 'متوسط' },
  { id: 'storytelling-with-data', title: 'سرد القصص بالبيانات', desc: 'فن السرد القصصي بالبيانات والتصورات', lessons: 2, duration: '60 د', icon: MessageCircle, color: 'from-teal-500/20 to-cyan-500/20', diff: 'متقدم' },
];

export default function CoursesPage() {
  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <Badge variant="gradient" className="mb-4"><Sparkles className="w-3.5 h-3.5" /> 8 كورسات متكاملة</Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4"><span className="text-gradient">مسارات التعلم</span></h1>
          <p className="text-xl text-gray-400">رحلة متكاملة من الأساسيات إلى الاحتراف</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courseData.map((course, i) => {
            const Icon = course.icon;
            return (
              <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href={`/courses/${course.id}`}>
                  <GlassCard hover className="h-full flex flex-col">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-4`}><Icon className={`w-6 h-6 text-white`} /></div>
                    <div className="flex-1">
                      <Badge variant="default" size="sm" className="mb-2">{course.diff}</Badge>
                      <h3 className="font-bold text-white text-lg mb-2">{course.title}</h3>
                      <p className="text-sm text-gray-400 mb-4">{course.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><PlayCircle className="w-3.5 h-3.5" />{course.lessons} دروس</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
                      </div>
                      <ChevronLeft className="w-4 h-4 text-indigo-400" />
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
