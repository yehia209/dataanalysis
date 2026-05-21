'use client';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Users, BookOpen, BarChart3, TrendingUp, Target, CheckCircle } from 'lucide-react';

const metrics = [
  { label: 'إجمالي المستخدمين', value: '156', change: '+12%', icon: Users, c: 'from-blue-500/20 to-cyan-500/20' },
  { label: 'النشطين', value: '89', change: '+8%', icon: TrendingUp, c: 'from-green-500/20 to-emerald-500/20' },
  { label: 'الدروس المكتملة', value: '1,247', change: '+23%', icon: CheckCircle, c: 'from-purple-500/20 to-pink-500/20' },
  { label: 'متوسط الإكمال', value: '68%', change: '+5%', icon: Target, c: 'from-yellow-500/20 to-orange-500/20' },
];

const quickActions = [
  { href: '/dashboard/admin/courses', label: 'إدارة الكورسات', icon: BookOpen },
  { href: '/dashboard/admin/lessons', label: 'إضافة درس', icon: BarChart3 },
  { href: '/dashboard/admin/users', label: 'المستخدمين', icon: Users },
  { href: '/dashboard/admin/analytics', label: 'التحليلات', icon: TrendingUp },
];

export default function AdminDashboard() {
  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">لوحة الإدارة</h1>
        <p className="text-gray-400">مرحباً في لوحة التحكم. راقب أداء المنصة والمستخدمين.</p>
      </motion.div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m, i) => { const Icon = m.icon; return (
          <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <GlassCard>
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${m.c} flex items-center justify-center`}><Icon className="w-5 h-5 text-white" /></div>
                <Badge variant="success" size="sm">{m.change}</Badge>
              </div>
              <p className="text-2xl font-bold text-white">{m.value}</p>
              <p className="text-sm text-gray-400">{m.label}</p>
            </GlassCard>
          </motion.div>
        );})}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard>
          <h2 className="text-lg font-bold text-white mb-4">إجراءات سريعة</h2>
          <div className="space-y-3">{quickActions.map(item => { const Icon = item.icon; return (
            <Link key={item.href} href={item.href}><div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5"><Icon className="w-5 h-5 text-indigo-400" /><span className="text-sm text-gray-200">{item.label}</span></div></Link>
          );})}</div>
        </GlassCard>
        <GlassCard>
          <h2 className="text-lg font-bold text-white mb-4">آخر النشاط</h2>
          <div className="text-center py-12 text-gray-400">قم بتوصيل Supabase لعرض البيانات الحية</div>
        </GlassCard>
      </div>
    </div>
  );
}
