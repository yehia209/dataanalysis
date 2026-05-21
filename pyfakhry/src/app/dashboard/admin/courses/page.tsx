'use client';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export default function AdminCoursesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة الكورسات</h1>
          <p className="text-gray-400">قم بتوصيل Supabase لعرض البيانات</p>
        </div>
        <Button glow leftIcon={<Plus className="w-4 h-4" />}>إضافة</Button>
      </div>
      <GlassCard className="p-12 text-center text-gray-400">
        <p className="text-lg">📊 قم بتوصيل Supabase لإدارة البيانات</p>
        <p className="text-sm mt-2">بعد ربط قاعدة البيانات، ستظهر هنا جميع السجلات مع إمكانية الإضافة والتعديل والحذف.</p>
      </GlassCard>
    </div>
  );
}
