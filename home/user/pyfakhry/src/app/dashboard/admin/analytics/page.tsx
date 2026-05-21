'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { BarChart3, TrendingUp, Users, BookOpen, CheckCircle, Clock } from 'lucide-react';

export default function AdminAnalyticsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">التحليلات</h1>
        <p className="text-gray-400">نظرة شاملة على أداء المنصة والمستخدمين</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard glow>
            <h2 className="text-lg font-bold text-white mb-4">نشاط المستخدمين</h2>
            <div className="space-y-4">
              {[
                { label: 'المستخدمون النشطون اليوم', value: 23, total: 156, color: 'bg-indigo-500' },
                { label: 'المستخدمون النشطون هذا الأسبوع', value: 89, total: 156, color: 'bg-purple-500' },
                { label: 'الدروس المكتملة اليوم', value: 47, total: 1247, color: 'bg-green-500' },
                { label: 'معدل الإكمال العام', value: 68, total: 100, color: 'bg-blue-500' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{item.label}</span>
                    <span className="text-gray-400">{item.value}/{item.total}</span>
                  </div>
                  <div className="w-full h-2 glass rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${(item.value / item.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard>
            <h2 className="text-lg font-bold text-white mb-4">مؤشرات سريعة</h2>
            <div className="space-y-4">
              {[
                { label: 'إجمالي المستخدمين', value: '156', change: '+12 مقارنة بالشهر الماضي', icon: Users },
                { label: 'إجمالي الدروس المكتملة', value: '1,247', change: '+23%', icon: CheckCircle },
                { label: 'متوسط وقت التعلم', value: '34 دقيقة', change: 'لدى اليوم', icon: Clock },
                { label: 'أكثر كورس نشاطاً', value: 'مقدمة في تحليل البيانات', change: '45 طالب', icon: BookOpen },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <Icon className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-400">{item.label}</p>
                      <p className="text-sm font-medium text-white">{item.value}</p>
                      <p className="text-xs text-gray-500">{item.change}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}