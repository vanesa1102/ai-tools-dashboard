import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/card';
import { useTranslation } from '../../../contexts/LanguageContext';
import { useTheme } from '../../../contexts/ThemeContext';
import type { CategoryUsage } from '../../../types';

interface CategoryUsageChartProps {
  data: CategoryUsage[];
  loading?: boolean;
}

export function CategoryUsageChart({ data, loading = false }: CategoryUsageChartProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  return (
    <Card className="p-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t.dashboard.usageByCategory}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.dashboard.usageByCategorySubtitle}</p>
      </div>
      
      {loading ? (
        <div className="h-[300px] flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Cargando datos...</p>
          </div>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
            <XAxis 
              type="number" 
              stroke={isDark ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
              tick={{ fill: isDark ? '#9ca3af' : '#6b7280' }}
            />
            <YAxis 
              dataKey="category" 
              type="category" 
              stroke={isDark ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }} 
              width={120}
              tick={{ fill: isDark ? '#9ca3af' : '#6b7280' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: isDark ? '#1f2937' : 'white',
                border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                color: isDark ? '#f3f4f6' : '#111827'
              }}
            />
            <Bar 
              dataKey="value" 
              fill="#10b981" 
              radius={[0, 8, 8, 0]} 
              name={t.dashboard.activeUsers}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
