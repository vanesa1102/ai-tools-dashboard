import { useTranslation } from '../../../contexts/LanguageContext';

export function LoadingState() {
  const { t } = useTranslation();
  
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
        <p className="mt-4 text-gray-600 dark:text-gray-400">{t.states.loading}</p>
      </div>
    </div>
  );
}
