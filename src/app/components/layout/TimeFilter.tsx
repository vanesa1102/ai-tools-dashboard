import { useTranslation } from '../../../contexts/LanguageContext';
import { TimePeriod } from '../../../mock/dashboardDataByPeriod';

interface TimeFilterProps {
  value: TimePeriod;
  onChange: (period: TimePeriod) => void;
}

export function TimeFilter({ value, onChange }: TimeFilterProps) {
  const { t } = useTranslation();
  
  return (
    <div className="flex items-center gap-2">
      <select 
        value={value}
        onChange={(e) => onChange(e.target.value as TimePeriod)}
        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      >
        <option value="30days">{t.dashboard.last30Days}</option>
        <option value="90days">{t.dashboard.last90Days}</option>
        <option value="12months">{t.dashboard.last12Months}</option>
        <option value="alltime">{t.dashboard.allTime}</option>
      </select>
    </div>
  );
}
