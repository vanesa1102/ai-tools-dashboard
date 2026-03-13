import { LucideIcon } from 'lucide-react';
import { cn } from './utils';

interface IconBoxProps {
  icon: LucideIcon;
  variant?: 'purple' | 'blue' | 'green' | 'orange' | 'red' | 'yellow';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const variantStyles = {
  purple: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
  blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
  green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
  orange: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400',
  red: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400',
  yellow: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400',
};

const sizeStyles = {
  sm: 'p-2',
  md: 'p-3',
  lg: 'p-4',
};

const iconSizeStyles = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

export function IconBox({ icon: Icon, variant = 'blue', size = 'md', className }: IconBoxProps) {
  return (
    <div className={cn('rounded-lg', sizeStyles[size], variantStyles[variant], className)}>
      <Icon className={iconSizeStyles[size]} />
    </div>
  );
}
