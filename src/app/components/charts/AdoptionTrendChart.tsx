import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/card';
import { useTranslation } from '../../../contexts/LanguageContext';
import type { AdoptionRecord } from '../../../types';

interface AdoptionTrendChartProps {
  data: AdoptionRecord[];
}

export function AdoptionTrendChart({ data }: AdoptionTrendChartProps) {
  const { t } = useTranslation();
  
  return (
    <Card className="p-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t.dashboard.adoptionTrend}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.dashboard.adoptionTrendSubtitle}</p>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorChatGPT" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorGemini" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorNotebook" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorWindsurf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorCursor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorCopilot" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
            </linearGradient>
          </defs>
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
            labelStyle={{ color: '#111827' }}
          />
          <Legend wrapperStyle={{ fontSize: '14px' }} />
          <Area 
            type="monotone" 
            dataKey="ChatGPT" 
            stackId="1" 
            stroke="#8b5cf6" 
            fill="url(#colorChatGPT)"
            name="ChatGPT"
          />
          <Area 
            type="monotone" 
            dataKey="Gemini" 
            stackId="1" 
            stroke="#3b82f6" 
            fill="url(#colorGemini)"
            name="Gemini"
          />
          <Area 
            type="monotone" 
            dataKey="Notebook" 
            stackId="1" 
            stroke="#10b981" 
            fill="url(#colorNotebook)"
            name="Notebook"
          />
          <Area 
            type="monotone" 
            dataKey="Windsurf" 
            stackId="1" 
            stroke="#f59e0b" 
            fill="url(#colorWindsurf)"
            name="Windsurf"
          />
          <Area 
            type="monotone" 
            dataKey="Cursor" 
            stackId="1" 
            stroke="#ef4444" 
            fill="url(#colorCursor)"
            name="Cursor"
          />
          <Area 
            type="monotone" 
            dataKey="Copilot" 
            stackId="1" 
            stroke="#06b6d4" 
            fill="url(#colorCopilot)"
            name="Copilot"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
