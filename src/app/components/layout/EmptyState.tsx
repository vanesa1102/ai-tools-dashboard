import { Database } from 'lucide-react';
import { useTranslation } from '../../../contexts/LanguageContext';

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  const { t } = useTranslation();
  
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center max-w-md">
        <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {title || t.states.noDataTitle}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {description || t.states.noDataDescription}
        </p>
      </div>
    </div>
  );
}
