import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/card';
import { useTranslation } from '../../../contexts/LanguageContext';
import { useTheme } from '../../../contexts/ThemeContext';
import type { AdoptionRecord } from '../../../types';

interface AdoptionTrendChartProps {
  data: AdoptionRecord[];
  loading?: boolean;
}

export function AdoptionTrendChart({ data, loading = false }: AdoptionTrendChartProps) {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  return (
    <Card className="p-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t.dashboard.adoptionTrend}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.dashboard.adoptionTrendSubtitle}</p>
      </div>
      
      {loading ? (
        <div className="h-[350px] flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Cargando datos...</p>
          </div>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
            <XAxis 
              dataKey="month" 
              stroke={isDark ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
              tick={{ fill: isDark ? '#9ca3af' : '#6b7280' }}
            />
            <YAxis 
              stroke={isDark ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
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
              labelStyle={{ color: isDark ? '#f3f4f6' : '#111827' }}
            />
            <Legend wrapperStyle={{ fontSize: '14px', color: isDark ? '#f3f4f6' : '#111827' }} />
            <Line 
              type="monotone" 
              dataKey="ChatGPT" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              dot={{ fill: '#8b5cf6', r: 4 }}
              activeDot={{ r: 6 }}
              name="ChatGPT"
            />
            <Line 
              type="monotone" 
              dataKey="Gemini" 
              stroke="#3b82f6" 
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
              name="Gemini"
            />
            <Line 
              type="monotone" 
              dataKey="Notebook" 
              stroke="#10b981" 
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
              name="Notebook"
            />
            <Line 
              type="monotone" 
              dataKey="Windsurf" 
              stroke="#f59e0b" 
              strokeWidth={3}
              dot={{ fill: '#f59e0b', r: 4 }}
              activeDot={{ r: 6 }}
              name="Windsurf"
            />
            <Line 
              type="monotone" 
              dataKey="Cursor" 
              stroke="#ef4444" 
              strokeWidth={3}
              dot={{ fill: '#ef4444', r: 4 }}
              activeDot={{ r: 6 }}
              name="Cursor"
            />
            <Line 
              type="monotone" 
              dataKey="Copilot" 
              stroke="#06b6d4" 
              strokeWidth={3}
              dot={{ fill: '#06b6d4', r: 4 }}
              activeDot={{ r: 6 }}
              name="Copilot"
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
