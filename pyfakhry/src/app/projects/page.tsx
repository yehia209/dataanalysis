'use client';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FolderKanban, Database, BarChart3, TrendingUp, Users, Target, ExternalLink } from 'lucide-react';

const projects = [
  { title: 'تحليل مبيعات التجزئة', difficulty: 'مبتدئ', desc: 'تحليل بيانات مبيعات متجر تجزئة لتحديد أفضل المنتجات', tools: ['Python', 'Pandas', 'Matplotlib'], dataset: '20,000+ صف', icon: BarChart3 },
  { title: 'تحليل سلوك العملاء', difficulty: 'مبتدئ', desc: 'تحليل سلوك العملاء وتقسيمهم إلى شرائح', tools: ['Python', 'Pandas', 'Seaborn'], dataset: '10,000+ عميل', icon: Users },
  { title: 'لوحة مبيعات تفاعلية', difficulty: 'متوسط', desc: 'إنشاء Dashboard تفاعلي لمتابعة مؤشرات الأداء', tools: ['Power BI', 'DAX', 'SQL'], dataset: '50,000+ صف', icon: TrendingUp },
  { title: 'تحليل حملات التسويق', difficulty: 'متوسط', desc: 'تحليل أداء الحملات التسويقية وحساب ROI', tools: ['Python', 'Tableau'], dataset: '15,000+ تفاعل', icon: Target },
];

export default function ProjectsPage() {
  return (
    <div className="particle-bg min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <Badge variant="gradient" className="mb-4"><FolderKanban className="w-3.5 h-3.5" /> مشاريع عملية</Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4"><span className="text-gradient">المشاريع العملية</span></h1>
          <p className="text-xl text-gray-400">طبّق مهاراتك على مشاريع حقيقية مع بيانات من سوق العمل</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <GlassCard hover className="h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center"><Icon className="w-7 h-7 text-indigo-400" /></div>
                    <Badge variant={p.difficulty === 'مبتدئ' ? 'success' : 'warning'} size="sm">{p.difficulty}</Badge>
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">{p.title}</h2>
                  <p className="text-sm text-gray-400 mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">{p.tools.map(t => <span key={t} className="px-2.5 py-1 rounded-lg glass text-xs text-indigo-300">{t}</span>)}</div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-xs text-gray-500 flex items-center gap-1"><Database className="w-3.5 h-3.5" />{p.dataset}</span>
                    <Button size="sm" variant="secondary" rightIcon={<ExternalLink className="w-3 h-3" />}>ابدأ المشروع</Button>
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
