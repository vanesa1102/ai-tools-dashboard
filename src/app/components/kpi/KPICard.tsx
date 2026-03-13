import { LucideIcon } from 'lucide-react';
import { Card } from '../ui/card';
import { IconBox } from '../ui/IconBox';
import { useTranslation } from '../../../contexts/LanguageContext';

type IconVariant = 'purple' | 'blue' | 'green' | 'orange' | 'red' | 'yellow';

interface KPICardProps {
  title: string;
  value: string | number;
  change: number;
  icon: LucideIcon;
  variant?: IconVariant;
}

export function KPICard({ title, value, change, icon, variant = 'blue' }: KPICardProps) {
  const { t } = useTranslation();
  const isPositive = change >= 0;
  
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{title}</p>
          <h3 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">{value}</h3>
          <div className="flex items-center gap-1">
            <span className={`text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {isPositive ? '↑' : '↓'} {Math.abs(change)}%
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{t.dashboard.vsLastMonth}</span>
          </div>
        </div>
        <IconBox icon={icon} variant={variant} />
      </div>
    </Card>
  );
}
