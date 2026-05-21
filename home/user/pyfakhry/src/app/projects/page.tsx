'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  FolderKanban,
  Database,
  BarChart3,
  TrendingUp,
  ChevronLeft,
  Clock,
  Users,
  Target,
  ExternalLink,
} from 'lucide-react';

const projects = [
  {
    title: 'تحليل مبيعات التجزئة',
    difficulty: 'مبتدئ',
    category: 'Retail Analytics',
    description: 'تحليل بيانات مبيعات متجر تجزئة لتحديد أفضل المنتجات والمواسم والمناطق',
    tools: ['Python', 'Pandas', 'Matplotlib'],
    dataset: '20,000+ صف',
    icon: BarChart3,
  },
  {
    title: 'تحليل سلوك العملاء',
    difficulty: 'مبتدئ',
    category: 'Customer Analytics',
    description: 'تحليل سلوك العملاء وتقسيمهم إلى شرائح بناءً على أنماط الشراء',
    tools: ['Python', 'Pandas', 'Seaborn'],
    dataset: '10,000+ عميل',
    icon: Users,
  },
  {
    title: 'لوحة مبيعات تفاعلية',
    difficulty: 'متوسط',
    category: 'Dashboard',
    description: 'إنشاء Dashboard تفاعلي لمتابعة مؤشرات الأداء الرئيسية للمبيعات',
    tools: ['Power BI', 'DAX', 'SQL'],
    dataset: '50,000+ صف',
    icon: TrendingUp,
  },
  {
    title: 'تحليل حملات التسويق',
    difficulty: 'متوسط',
    category: 'Marketing Analytics',
    description: 'تحليل أداء الحملات التسويقية وحساب عائد الاستثمار (ROI)',
    tools: ['Python', 'Pandas', 'Tableau'],
    dataset: '15,000+ تفاعل',
    icon: Target,
  },
];

export default function ProjectsPage() {
  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge variant="gradient" size="md" className="mb-4">
            <FolderKanban className="w-3.5 h-3.5" />
            مشاريع عملية
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">المشاريع العملية</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            طبّق مهاراتك على مشاريع حقيقية. كل مشروع يأتي مع بيانات حقيقية وسيناريو عمل واقعي.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard hover glow className="h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-indigo-400" />
                    </div>
                    <Badge variant={project.difficulty === 'مبتدئ' ? 'success' : 'warning'} size="sm">
                      {project.difficulty}
                    </Badge>
                  </div>

                  <h2 className="text-xl font-bold text-white mb-2">{project.title}</h2>
                  <p className="text-sm text-gray-400 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tools.map((tool) => (
                      <span key={tool} className="px-2.5 py-1 rounded-lg glass text-xs text-indigo-300">
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Database className="w-3.5 h-3.5" />
                      {project.dataset}
                    </span>
                    <Link href="/dashboard/student/projects">
                      <Button size="sm" variant="secondary" rightIcon={<ExternalLink className="w-3 h-3" />}>
                        ابدأ المشروع
                      </Button>
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}