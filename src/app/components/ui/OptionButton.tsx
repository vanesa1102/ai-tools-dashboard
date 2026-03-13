import { ReactNode } from 'react';
import { cn } from './utils';

interface OptionButtonProps {
  isSelected: boolean;
  onClick: () => void;
  children: ReactNode;
  variant?: 'blue' | 'purple' | 'green' | 'orange';
  className?: string;
}

const variantStyles = {
  blue: 'bg-blue-600',
  purple: 'bg-purple-600',
  green: 'bg-green-600',
  orange: 'bg-orange-600',
};

export function OptionButton({ 
  isSelected, 
  onClick, 
  children, 
  variant = 'blue',
  className 
}: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all',
        isSelected
          ? `${variantStyles[variant]} text-white shadow-md`
          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600',
        className
      )}
    >
      {children}
    </button>
  );
}
