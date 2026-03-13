import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/card';
import { useTranslation } from '../../../contexts/LanguageContext';
import type { UsageLevelEvolution } from '../../../types';

interface GeneralToolsEvolutionChartProps {
  data: UsageLevelEvolution[];
  loading?: boolean;
}

export function GeneralToolsEvolutionChart({ data, loading = false }: GeneralToolsEvolutionChartProps) {
  const { t } = useTranslation();
  
  return (
    <Card className="p-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {t.dashboard.generalToolsEvolution}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {t.dashboard.generalToolsEvolutionSubtitle}
        </p>
      </div>
      
      {loading ? (
        <div className="h-[350px] flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t.dashboard.loadingData}</p>
          </div>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
            <XAxis 
              dataKey="month" 
              stroke="#6b7280" 
              style={{ fontSize: '12px' }}
              tick={{ fill: '#6b7280' }}
              className="dark:stroke-gray-400"
            />
            <YAxis 
              stroke="#6b7280" 
              style={{ fontSize: '12px' }}
              tick={{ fill: '#6b7280' }}
              className="dark:stroke-gray-400"
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
              labelStyle={{ color: '#111827', fontWeight: 'bold' }}
            />
            <Legend wrapperStyle={{ fontSize: '14px' }} />
            <Line 
              type="monotone" 
              dataKey="daily" 
              stroke="#10b981" 
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 5 }}
              activeDot={{ r: 7 }}
              name={t.dashboard.daily}
            />
            <Line 
              type="monotone" 
              dataKey="frequent" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 5 }}
              activeDot={{ r: 7 }}
              name={t.dashboard.frequent}
            />
            <Line 
              type="monotone" 
              dataKey="low" 
              stroke="#f59e0b" 
              strokeWidth={3}
              dot={{ fill: '#f59e0b', r: 5 }}
              activeDot={{ r: 7 }}
              name={t.dashboard.low}
            />
            <Line 
              type="monotone" 
              dataKey="noUse" 
              stroke="#ef4444" 
              strokeWidth={3}
              dot={{ fill: '#ef4444', r: 5 }}
              activeDot={{ r: 7 }}
              name={t.dashboard.noUse}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
