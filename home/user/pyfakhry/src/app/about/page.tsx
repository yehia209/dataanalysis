'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  BarChart3,
  Github,
  Linkedin,
  Mail,
  BookOpen,
  Brain,
  Target,
  Lightbulb,
  Quote,
  MapPin,
  GraduationCap,
  Database,
  TrendingUp,
  ExternalLink,
} from 'lucide-react';

const founderInfo = {
  name: 'Yehia Khalaf',
  title: 'محلل بيانات و مطور Full-Stack',
  description: 'طالب حاسوب وذكاء اصطناعي ومحلل بيانات متكامل بخبرة قوية في Power BI و Tableau و SQL و Excel و Python. شغوف بتحويل البيانات الخام إلى رؤى وقصص تدعم اتخاذ القرارات التجارية.',
  email: 'yhyykhlf460@gmail.com',
  phone: '+20 102 805 6862',
  location: 'مصر',
};

const skills = [
  { icon: Database, label: 'Python for Data Analysis', level: 'متقدم' },
  { icon: TrendingUp, label: 'Power BI & Tableau', level: 'متقدم' },
  { icon: BarChart3, label: 'SQL & Databases', level: 'متقدم' },
  { icon: Brain, label: 'Business Intelligence', level: 'متقدم' },
  { icon: GraduationCap, label: 'Computer Science & AI', level: 'جامعي' },
];

const links = [
  { icon: Github, href: 'https://github.com/yehia209', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/yehia-khalaf-5b98443a2', label: 'LinkedIn' },
  { icon: BarChart3, href: 'https://share.google/g2CAY2QwBOVRo54oq', label: 'Tableau Public' },
  { icon: ExternalLink, href: 'https://www.tiktok.com/@yehia11125', label: 'TikTok' },
];

export default function AboutPage() {
  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-6 animate-float">
            <BarChart3 className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">عن PyFakhry</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            منصة تعلم تحليل البيانات التفاعلية الأولى بالعربية
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <GlassCard glow className="p-8 md:p-12 text-center">
            <Quote className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
            <p className="text-xl md:text-2xl text-white leading-relaxed max-w-3xl mx-auto">
              &ldquo;نؤمن أن تحليل البيانات ليس مجرد مهارة تقنية، بل هو طريقة تفكير.
              هدفنا هو تخريج محللين قادرين على فهم الأعمال، واستخراج الرؤى، واتخاذ القرارات المبنية على البيانات.&rdquo;
            </p>
          </GlassCard>
        </motion.div>

        {/* What Makes Us Different */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="text-gradient">ما الذي يميزنا؟</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Target, title: 'تعلم تفاعلي', desc: 'لست مجرد مشاهد. أنت من يقوم بالتحليل والتطبيق بنفسك' },
              { icon: Lightbulb, title: 'تفكير عملي', desc: 'نتجاوز الأكواد إلى فهم السياق التجاري واتخاذ القرارات' },
              { icon: BookOpen, title: 'محتوى عربي متكامل', desc: 'شروحات بالعربية مع المصطلحات الإنجليزية التقنية' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <GlassCard key={i}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </GlassCard>
              );
            })}
          </div>
        </motion.div>

        {/* Founder Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="text-gradient">المؤسس</span>
          </h2>

          <GlassCard className="p-8 md:p-10">
            <div className="flex flex-col md:flex-row items-start gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-5xl font-bold text-white">
                  YK
                </div>
              </div>

              {/* Info */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-1">{founderInfo.name}</h3>
                <p className="text-indigo-400 font-medium mb-4">{founderInfo.title}</p>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {founderInfo.description}
                </p>

                {/* Contact Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <Mail className="w-4 h-4 text-indigo-400" />
                    <a href={`mailto:${founderInfo.email}`} className="hover:text-indigo-300 transition-colors" dir="ltr">
                      {founderInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <MapPin className="w-4 h-4 text-indigo-400" />
                    <span>{founderInfo.location}</span>
                  </div>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {skills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <span
                        key={skill.label}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-sm text-indigo-300 border border-indigo-500/20"
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {skill.label}
                      </span>
                    );
                  })}
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-3">
                  {links.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-white/10 text-sm text-gray-300 hover:text-white transition-all"
                      >
                        <Icon className="w-4 h-4" />
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <GlassCard className="p-10">
            <h3 className="text-2xl font-bold text-white mb-4">ابدأ رحلتك الآن</h3>
            <p className="text-gray-400 mb-6">انضم إلى مجتمع محللي البيانات وتعلم بالعربية</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/courses">
                <Button glow>تصفح الكورسات</Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary">تواصل معنا</Button>
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}