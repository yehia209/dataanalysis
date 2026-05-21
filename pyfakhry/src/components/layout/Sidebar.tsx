'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/auth-store';
import { LayoutDashboard, BookOpen, Users, BarChart3, FolderKanban, Trophy, GraduationCap, ChevronLeft, Home, FileText } from 'lucide-react';

interface SidebarProps { isOpen: boolean; onToggle: () => void; }

const adminNavItems = [
  { href: '/dashboard/admin', label: 'نظرة عامة', icon: LayoutDashboard },
  { href: '/dashboard/admin/courses', label: 'الكورسات', icon: BookOpen },
  { href: '/dashboard/admin/lessons', label: 'الدروس', icon: FileText },
  { href: '/dashboard/admin/users', label: 'المستخدمين', icon: Users },
  { href: '/dashboard/admin/projects', label: 'المشاريع', icon: FolderKanban },
  { href: '/dashboard/admin/analytics', label: 'التحليلات', icon: BarChart3 },
];

const studentNavItems = [
  { href: '/dashboard/student', label: 'لوحة التعلم', icon: LayoutDashboard },
  { href: '/dashboard/student/courses', label: 'الكورسات', icon: BookOpen },
  { href: '/dashboard/student/projects', label: 'المشاريع', icon: FolderKanban },
  { href: '/dashboard/student/achievements', label: 'الإنجازات', icon: Trophy },
];

export function AdminSidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const navItems = user?.role === 'admin' ? adminNavItems : studentNavItems;

  return (
    <AnimatePresence mode="wait">
      <motion.aside initial={{ width: isOpen ? 280 : 80 }} animate={{ width: isOpen ? 280 : 80 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed right-0 top-16 bottom-0 z-30 glass border-l border-white/5 overflow-hidden">
        <div className="p-4 h-full flex flex-col">
          <button onClick={onToggle} className={cn('mb-4 p-2 rounded-xl glass hover:bg-white/10 transition-all', !isOpen && 'mx-auto')}>
            <ChevronLeft className={cn('w-4 h-4 text-gray-400 transition-transform', !isOpen && 'rotate-180')} />
          </button>
          {isOpen && user && (
            <div className="mb-6 p-3 rounded-xl bg-white/5">
              <p className="text-sm font-medium text-white truncate">{user.full_name}</p>
              <p className="text-xs text-gray-400">{user.role === 'admin' ? 'مدير النظام' : 'طالب'}</p>
            </div>
          )}
          <div className="flex-1 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}
                  className={cn('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                    isActive ? 'text-indigo-300 bg-indigo-500/10 border border-indigo-500/20' : 'text-gray-300 hover:text-white hover:bg-white/5',
                    !isOpen && 'justify-center px-2')}>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {isOpen && <span>{item.label}</span>}
                </Link>
              );
            })}
            <div className="my-4 border-t border-white/5" />
            <Link href="/"
              className={cn('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-gray-400 hover:text-white hover:bg-white/5', !isOpen && 'justify-center px-2')}>
              <Home className="w-5 h-5" />
              {isOpen && <span>الرئيسية</span>}
            </Link>
          </div>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
