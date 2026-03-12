import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from './ui/card';

const data = [
  { tool: 'ChatGPT', users: 8500, engagement: 7200 },
  { tool: 'MidJourney', users: 5600, engagement: 4800 },
  { tool: 'GitHub Copilot', users: 4800, engagement: 4200 },
  { tool: 'Notion AI', users: 4400, engagement: 3800 },
  { tool: 'Jasper', users: 3200, engagement: 2600 },
  { tool: 'Copy.ai', users: 2800, engagement: 2200 },
];

export function ToolComparisonChart() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Tool Comparison</h3>
        <p className="text-sm text-gray-500 mt-1">Active users vs engagement rate</p>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="tool" stroke="#6b7280" style={{ fontSize: '12px' }} />
          <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
          />
          <Legend wrapperStyle={{ fontSize: '14px' }} />
          <Bar dataKey="users" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Active Users" />
          <Bar dataKey="engagement" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Engaged Users" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
