'use client';
import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string; icon?: React.ReactNode; }

export function Input({ label, error, icon, className, ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>}
      <div className="relative">
        {icon && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">{icon}</div>}
        <input className={cn('glass-input w-full px-4 py-3', icon && 'pr-12', error && 'border-red-500/50', className)} {...props} />
      </div>
      {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
  );
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; error?: string; }
export function TextArea({ label, error, className, ...props }: TextAreaProps) {
  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-medium text-gray-300 mb-1">{label}</label>}
      <textarea className={cn('glass-input w-full px-4 py-3 min-h-[120px] resize-y', error && 'border-red-500/50', className)} {...props} />
      {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
  );
}
