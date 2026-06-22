import { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', children, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 active:scale-95',
        variant === 'primary' && 'bg-accent hover:bg-accent-hover text-white hover:shadow-lg hover:shadow-accent/25',
        variant === 'secondary' && 'bg-surface-light hover:bg-surface border border-border text-white',
        variant === 'ghost' && 'hover:bg-white/5 text-gray-300',
        size === 'sm' && 'px-3 py-1.5 text-xs',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'lg' && 'px-7 py-3.5 text-base',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex px-2 py-0.5 text-xs font-medium rounded-full',
        variant === 'default' && 'bg-accent/10 text-accent',
        variant === 'success' && 'bg-green-500/10 text-green-400',
        variant === 'warning' && 'bg-yellow-500/10 text-yellow-400',
        variant === 'danger' && 'bg-red-500/10 text-red-400'
      )}
    >
      {children}
    </span>
  );
}
