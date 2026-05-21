'use client';

import { GlassCard } from '@/components/ui/glass-card';
import { Badge } from '@/components/ui/data-display';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Users, Shield, UserCog, Trash2 } from 'lucide-react';

const users = [
  { id: 1, name: 'Yehia Khalaf', email: 'yhyykhlf460@gmail.com', role: 'admin', joined: '2025-04-01', status: 'active' },
  { id: 2, name: 'Ahmed Mohamed', email: 'ahmed@example.com', role: 'student', joined: '2025-05-10', status: 'active' },
  { id: 3, name: 'Sara Ali', email: 'sara@example.com', role: 'student', joined: '2025-05-15', status: 'active' },
  { id: 4, name: 'Omar Hassan', email: 'omar@example.com', role: 'student', joined: '2025-05-18', status: 'inactive' },
];

export default function AdminUsersPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة المستخدمين</h1>
          <p className="text-gray-400">إدارة المستخدمين والأدوار والصلاحيات</p>
        </div>
        <Button variant="secondary" leftIcon={<UserCog className="w-4 h-4" />}>
          إدارة الأدوار
        </Button>
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-right p-4 text-sm text-gray-400 font-medium">المستخدم</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">البريد</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الدور</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">تاريخ الانضمام</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">الحالة</th>
                <th className="text-right p-4 text-sm text-gray-400 font-medium">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-xs font-bold text-indigo-300">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-sm text-white">{user.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-400" dir="ltr">{user.email}</td>
                  <td className="p-4">
                    <Badge variant={user.role === 'admin' ? 'gradient' : 'default'} size="sm">
                      {user.role === 'admin' ? 'مدير' : 'طالب'}
                    </Badge>
                  </td>
                  <td className="p-4 text-sm text-gray-400">{user.joined}</td>
                  <td className="p-4">
                    <Badge variant={user.status === 'active' ? 'success' : 'warning'} size="sm">
                      {user.status === 'active' ? 'نشط' : 'غير نشط'}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white"><Shield className="w-4 h-4" /></button>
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