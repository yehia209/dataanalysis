'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Badge, Alert } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { BookOpen, Plus, Edit, Eye, Trash2, Search } from 'lucide-react';

const courses = [
  { id: 1, title: 'مقدمة في تحليل البيانات', lessons: 2, students: 45, status: 'منشور', date: '2025-05-01' },
  { id: 2, title: 'عقلية المحلل', lessons: 2, students: 38, status: 'منشور', date: '2025-05-05' },
  { id: 3, title: 'تنظيف البيانات', lessons: 3, students: 30, status: 'منشور', date: '2025-05-10' },
  { id: 4, title: 'أساسيات Pandas', lessons: 2, students: 25, status: 'مسودة', date: '2025-05-15' },
];

export default function AdminCoursesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة الكورسات</h1>
          <p className="text-gray-400">إضافة وتعديل وإدارة الكورسات التعليمية</p>
        </div>
        <Button glow leftIcon={<Plus className="w-4 h-4" />}>
          إضافة كورس جديد
        </Button>
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الكورس</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الدروس</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الطلاب</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الحالة</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">التاريخ</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course, i) => (
                <motion.tr
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-4 h-4 text-indigo-400" />
                      <span className="text-sm text-white">{course.title}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-400">{course.lessons}</td>
                  <td className="p-4 text-sm text-gray-400">{course.students}</td>
                  <td className="p-4">
                    <Badge variant={course.status === 'منشور' ? 'success' : 'warning'} size="sm">
                      {course.status}
                    </Badge>
                  </td>
                  <td className="p-4 text-sm text-gray-400">{course.date}</td>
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