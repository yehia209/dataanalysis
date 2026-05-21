'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { FileText, Plus, Edit, Eye, Trash2 } from 'lucide-react';

const lessons = [
  { id: 1, title: 'ما هو تحليل البيانات؟', course: 'مقدمة في تحليل البيانات', duration: '30 د', status: 'منشور' },
  { id: 2, title: 'أنواع البيانات ومصادرها', course: 'مقدمة في تحليل البيانات', duration: '30 د', status: 'منشور' },
  { id: 3, title: 'التفكير النقدي', course: 'عقلية المحلل', duration: '30 د', status: 'منشور' },
  { id: 4, title: 'لماذا ننظف البيانات؟', course: 'تنظيف البيانات', duration: '30 د', status: 'مسودة' },
];

export default function AdminLessonsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة الدروس</h1>
          <p className="text-gray-400">إضافة وتحرير محتوى الدروس التعليمية</p>
        </div>
        <Button glow leftIcon={<Plus className="w-4 h-4" />}>
          إضافة درس جديد
        </Button>
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الدرس</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الكورس</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">المدة</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الحالة</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((lesson, i) => (
                <motion.tr
                  key={lesson.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-indigo-400" />
                      <span className="text-sm text-white">{lesson.title}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-400">{lesson.course}</td>
                  <td className="p-4 text-sm text-gray-400">{lesson.duration}</td>
                  <td className="p-4">
                    <Badge variant={lesson.status === 'منشور' ? 'success' : 'warning'} size="sm">{lesson.status}</Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white"><Edit className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-white/10 text-red-400"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}