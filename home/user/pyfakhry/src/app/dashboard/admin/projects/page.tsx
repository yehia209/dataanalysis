'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { FolderKanban, Plus, Edit, Eye, Trash2 } from 'lucide-react';

const projects = [
  { id: 1, title: 'تحليل مبيعات التجزئة', submissions: 12, difficulty: 'مبتدئ', status: 'منشور' },
  { id: 2, title: 'تحليل سلوك العملاء', submissions: 8, difficulty: 'مبتدئ', status: 'منشور' },
  { id: 3, title: 'لوحة مبيعات تفاعلية', submissions: 5, difficulty: 'متوسط', status: 'منشور' },
];

export default function AdminProjectsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة المشاريع</h1>
          <p className="text-gray-400">إدارة المشاريع العملية والتسليمات</p>
        </div>
        <Button glow leftIcon={<Plus className="w-4 h-4" />}>إضافة مشروع</Button>
      </div>
      <GlassCard>...</GlassCard>
    </div>
  );
}