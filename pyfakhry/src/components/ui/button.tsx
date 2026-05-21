'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  glow?: boolean;
}

export function Button({ children, variant = 'primary', size = 'md', isLoading = false, leftIcon, rightIcon, glow = false, className, disabled, ...props }: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300';
  const variants = {
    primary: 'glass-button text-white',
    secondary: 'glass bg-white/5 text-white hover:bg-white/10 border border-white/10',
    ghost: 'text-gray-300 hover:text-white hover:bg-white/5 rounded-xl',
    outline: 'border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10',
    danger: 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20',
  };
  const sizes = { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-base', lg: 'px-8 py-4 text-lg' };

  const btn = (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], glow && 'animate-pulse-glow', disabled && 'opacity-50 cursor-not-allowed', className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </button>
  );

  if (disabled) return btn;

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
      {btn}
    </motion.div>
  );
}
