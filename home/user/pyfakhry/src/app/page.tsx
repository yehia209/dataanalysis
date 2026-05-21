'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/glass-card';
import { ArrowLeft, BarChart3, BookOpen, Brain, Code2, LineChart, Palette, TrendingUp, Users, Zap, CheckCircle, PlayCircle, Database, Shield, MessageCircle } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const features = [
  { icon: Brain, title: 'تفكير تحليلي', description: 'طور عقليتك التحليلية وفكر مثل محلل بيانات محترف' },
  { icon: Code2, title: 'Python & SQL', description: 'تعلم الأدوات الأساسية لتحليل البيانات بشكل عملي' },
  { icon: BarChart3, title: 'تصور البيانات', description: 'حوّل الأرقام إلى قصص مرئية مؤثرة باستخدام charts و dashboards' },
  { icon: TrendingUp, title: 'ذكاء الأعمال', description: 'افهم Business Intelligence واتخذ قرارات مبنية على البيانات' },
  { icon: Database, title: 'مشاريع حقيقية', description: 'طبّق ما تتعلمه على مجموعات بيانات حقيقية من سوق العمل' },
  { icon: MessageCircle, title: 'سرد القصص', description: 'تعلّم فن Storytelling with Data لإيصال رؤاك بفعالية' },
];

const stats = [
  { value: '8+', label: 'كورسات متكاملة' },
  { value: '50+', label: 'درس تفاعلي' },
  { value: '15+', label: 'مشروع عملي' },
  { value: '100%', label: 'تعلم عملي' },
];

const courses = [
  { title: 'مقدمة في تحليل البيانات', lessons: 2, desc: 'أساسيات تحليل البيانات وأنواعها ومصادرها' },
  { title: 'عقلية المحلل', lessons: 2, desc: 'التفكير النقدي وفهم السياق التجاري' },
  { title: 'تنظيف البيانات', lessons: 3, desc: 'التعامل مع القيم المفقودة والتكرارات والقيم الشاذة' },
  { title: 'أساسيات Pandas', lessons: 2, desc: 'Series, DataFrame, قراءة وكتابة البيانات' },
  { title: 'GroupBy', lessons: 2, desc: 'التجميع والتحليل حسب الفئات' },
  { title: 'تصور البيانات', lessons: 2, desc: 'مبادئ التصور و Matplotlib & Seaborn' },
  { title: 'لوحات البيانات', lessons: 2, desc: 'تصميم Dashboards باستخدام Power BI و Tableau' },
  { title: 'سرد القصص', lessons: 2, desc: 'هيكلة السرد القصصي وسرد البيانات بصرياً' },
];

export default function HomePage() {
  return (
    <div className="particle-bg">
      {/* ============================================================================
          Hero Section
          ============================================================================ */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 60, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, 100, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-indigo-300 mb-8"
            >
              <Zap className="w-4 h-4" />
              منصة تحليل البيانات التفاعلية الأولى بالعربية
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            >
              <span className="text-gradient">حوّل بياناتك</span>
              <br />
              <span className="text-white">إلى قرارات</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed"
            >
              منصة PyFakhry التفاعلية تأخذك من الصفر إلى الاحتراف في تحليل البيانات.
              تعلم Python, SQL, Power BI, Tableau من خلال مشاريع حقيقية وتفكير عملي.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/courses">
                <Button size="lg" glow rightIcon={<ArrowLeft className="w-5 h-5" />}>
                  ابدأ التعلم مجاناً
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="secondary" size="lg">
                  اعرف المزيد
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
          >
            {stats.map((stat, i) => (
              <GlassCard key={stat.label} delay={0.8 + i * 0.1} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </GlassCard>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================================
          Features Section
          ============================================================================ */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">لماذا PyFakhry؟</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
              لسنا مجرد منصة تعليمية. نحن نظام متكامل لبناء محلل بيانات حقيقي
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div key={feature.title} variants={fadeUp}>
                  <GlassCard glow={i === 0}>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============================================================================
          Courses Preview
          ============================================================================ */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">مسارات التعلم</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
              رحلة متكاملة من الأساسيات إلى الاحتراف
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {courses.map((course, i) => (
              <motion.div key={course.title} variants={fadeUp}>
                <Link href="/courses">
                  <GlassCard>
                    <div className="flex items-center justify-between mb-3">
                      <Badge>{course.lessons} دروس</Badge>
                      <PlayCircle className="w-5 h-5 text-indigo-400" />
                    </div>
                    <h3 className="font-bold text-white mb-1">{course.title}</h3>
                    <p className="text-xs text-gray-400">{course.desc}</p>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link href="/courses">
              <Button variant="secondary" rightIcon={<ArrowLeft className="w-4 h-4" />}>
                استعرض جميع الكورسات
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============================================================================
          CTA Section
          ============================================================================ */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard glow className="p-12 md:p-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                <span className="text-gradient">استعد لتكون محلل بيانات</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                انضم إلى PyFakhry وابدأ رحلتك في عالم تحليل البيانات. دروس تفاعلية، مشاريع حقيقية، ومحتوى عربي متكامل.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/auth/signup">
                  <Button size="lg" glow>
                    اشترك مجاناً
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="secondary" size="lg">
                    اعرف عن المؤسس
                  </Button>
                </Link>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
      {children}
    </span>
  );
}