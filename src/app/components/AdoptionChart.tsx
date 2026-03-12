import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from './ui/card';

const data = [
  { month: 'Jan', ChatGPT: 4000, MidJourney: 2400, GitHub: 2400, Notion: 1800 },
  { month: 'Feb', ChatGPT: 4500, MidJourney: 2800, GitHub: 2600, Notion: 2100 },
  { month: 'Mar', ChatGPT: 5200, MidJourney: 3100, GitHub: 2900, Notion: 2400 },
  { month: 'Apr', ChatGPT: 5800, MidJourney: 3600, GitHub: 3200, Notion: 2800 },
  { month: 'May', ChatGPT: 6500, MidJourney: 4100, GitHub: 3600, Notion: 3200 },
  { month: 'Jun', ChatGPT: 7200, MidJourney: 4600, GitHub: 4000, Notion: 3600 },
  { month: 'Jul', ChatGPT: 7800, MidJourney: 5100, GitHub: 4400, Notion: 4000 },
  { month: 'Aug', ChatGPT: 8500, MidJourney: 5600, GitHub: 4800, Notion: 4400 },
];

export function AdoptionChart() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">AI Tool Adoption Trend</h3>
        <p className="text-sm text-gray-500 mt-1">Monthly active users across AI tools</p>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorChatGPT" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorMidJourney" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorGitHub" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorNotion" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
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
          <Area type="monotone" dataKey="ChatGPT" stackId="1" stroke="#8b5cf6" fill="url(#colorChatGPT)" />
          <Area type="monotone" dataKey="MidJourney" stackId="1" stroke="#3b82f6" fill="url(#colorMidJourney)" />
          <Area type="monotone" dataKey="GitHub" stackId="1" stroke="#10b981" fill="url(#colorGitHub)" />
          <Area type="monotone" dataKey="Notion" stackId="1" stroke="#f59e0b" fill="url(#colorNotion)" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
