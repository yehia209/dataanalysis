'use client';
import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface BadgeProps { children: React.ReactNode; variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'gradient'; size?: 'sm' | 'md'; className?: string; }
export function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  const variants = {
    default: 'bg-white/5 text-gray-300 border border-white/10',
    success: 'bg-green-500/10 text-green-400 border border-green-500/30',
    warning: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30',
    error: 'bg-red-500/10 text-red-400 border border-red-500/30',
    info: 'bg-blue-500/10 text-blue-400 border border-blue-500/30',
    gradient: 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 border border-indigo-500/30',
  };
  const sizes = { sm: 'px-2 py-0.5 text-xs', md: 'px-3 py-1 text-sm' };
  return <span className={cn('inline-flex items-center gap-1.5 rounded-full font-medium', variants[variant], sizes[size], className)}>{children}</span>;
}

interface AlertProps { children: React.ReactNode; variant?: 'info' | 'success' | 'warning' | 'error'; className?: string; }
export function Alert({ children, variant = 'info', className }: AlertProps) {
  const colors = { info: 'border-blue-500/30 bg-blue-500/5', success: 'border-green-500/30 bg-green-500/5', warning: 'border-yellow-500/30 bg-yellow-500/5', error: 'border-red-500/30 bg-red-500/5' };
  return <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className={cn('flex items-start gap-3 rounded-xl border p-4 text-sm', colors[variant], className)}>{children}</motion.div>;
}

interface ProgressBarProps { value: number; max?: number; size?: 'sm' | 'md' | 'lg'; showLabel?: boolean; className?: string; }
export function ProgressBar({ value, max = 100, size = 'md', showLabel = true, className }: ProgressBarProps) {
  const percentage = Math.min(Math.round((value / max) * 100), 100);
  const sizes = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  return (
    <div className={cn('space-y-1', className)}>
      {showLabel && <div className="flex justify-between text-sm text-gray-400"><span>التقدم</span><span>{percentage}%</span></div>}
      <div className={cn('w-full glass rounded-full overflow-hidden', sizes[size])}>
        <motion.div initial={{ width: 0 }} animate={{ width: `${percentage}%` }} transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full" style={{ background: 'var(--gradient-primary)' }} />
      </div>
    </div>
  );
}
