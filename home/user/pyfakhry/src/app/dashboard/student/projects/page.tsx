'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge, ProgressBar } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { FolderKanban, ChevronLeft, ExternalLink, CheckCircle, Clock } from 'lucide-react';

const myProjects = [
  { title: 'تحليل مبيعات التجزئة', status: 'مقدم', date: '2025-05-20', score: 85 },
  { title: 'تحليل سلوك العملاء', status: 'مسودة', date: '2025-05-22', score: null },
];

export default function StudentProjectsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">مشاريعي</h1>
        <p className="text-gray-400">المشاريع العملية التي تعمل عليها</p>
      </div>

      <div className="space-y-4">
        {myProjects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassCard hover>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                    <FolderKanban className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{project.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <Badge variant={project.status === 'مقدم' ? 'success' : 'warning'} size="sm">
                        {project.status}
                      </Badge>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {project.date}
                      </span>
                    </div>
                  </div>
                </div>
                {project.score && (
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-400">{project.score}%</p>
                    <p className="text-xs text-gray-400">الدرجة</p>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link href="/projects">
          <Button variant="secondary" leftIcon={<ExternalLink className="w-4 h-4" />}>
            استعرض المشاريع المتاحة
          </Button>
        </Link>
      </div>
    </div>
  );
}