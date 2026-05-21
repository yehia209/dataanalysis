'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge, ProgressBar } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Users,
  BookOpen,
  BarChart3,
  TrendingUp,
  Target,
  Clock,
  CheckCircle,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

const metrics = [
  { label: 'إجمالي المستخدمين', value: '156', change: '+12%', icon: Users, color: 'from-blue-500/20 to-cyan-500/20' },
  { label: 'المستخدمين النشطين', value: '89', change: '+8%', icon: TrendingUp, color: 'from-green-500/20 to-emerald-500/20' },
  { label: 'الدروس المكتملة', value: '1,247', change: '+23%', icon: CheckCircle, color: 'from-purple-500/20 to-pink-500/20' },
  { label: 'متوسط الإكمال', value: '68%', change: '+5%', icon: Target, color: 'from-yellow-500/20 to-orange-500/20' },
];

const recentUsers = [
  { name: 'Ahmed Mohamed', email: 'ahmed@example.com', role: 'student', date: '2025-05-21' },
  { name: 'Sara Ali', email: 'sara@example.com', role: 'student', date: '2025-05-20' },
  { name: 'Omar Hassan', email: 'omar@example.com', role: 'student', date: '2025-05-19' },
];

export default function AdminDashboard() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          لوحة الإدارة
        </h1>
        <p className="text-gray-400">مرحباً بك في لوحة التحكم. راقب أداء المنصة والمستخدمين.</p>
      </motion.div>

      {/* Metrics */}
      <motion.div
        initial="initial"
        animate="animate"
        variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {metrics.map((metric, i) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard glow={i === 0}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <Badge variant={metric.change.startsWith('+') ? 'success' : 'warning'} size="sm">
                    {metric.change}
                  </Badge>
                </div>
                <p className="text-2xl font-bold text-white">{metric.value}</p>
                <p className="text-sm text-gray-400">{metric.label}</p>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions + Recent Users */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard className="h-full">
            <h2 className="text-lg font-bold text-white mb-4">إجراءات سريعة</h2>
            <div className="space-y-3">
              {[
                { href: '/dashboard/admin/courses', label: 'إدارة الكورسات', icon: BookOpen },
                { href: '/dashboard/admin/lessons', label: 'إضافة درس جديد', icon: BarChart3 },
                { href: '/dashboard/admin/users', label: 'إدارة المستخدمين', icon: Users },
                { href: '/dashboard/admin/analytics', label: 'عرض التحليلات', icon: TrendingUp },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href}>
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all">
                      <Icon className="w-5 h-5 text-indigo-400" />
                      <span className="text-sm text-gray-200">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard className="h-full">
            <h2 className="text-lg font-bold text-white mb-4">آخر المستخدمين</h2>
            <div className="space-y-3">
              {recentUsers.map((user) => (
                <div key={user.email} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-sm font-bold text-indigo-300">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{user.name}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </div>
                  <Badge variant="default" size="sm">
                    {user.role === 'admin' ? 'مدير' : 'طالب'}
                  </Badge>
                </div>
              ))}
            </div>
            <Link href="/dashboard/admin/users">
              <Button variant="ghost" size="sm" className="w-full mt-3">
                عرض الكل
              </Button>
            </Link>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}