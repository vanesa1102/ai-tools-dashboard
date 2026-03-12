import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from './ui/card';

const data = [
  { category: 'Content Creation', value: 12500 },
  { category: 'Code Generation', value: 9800 },
  { category: 'Design', value: 7600 },
  { category: 'Productivity', value: 6400 },
  { category: 'Data Analysis', value: 4200 },
];

export function CategoryBreakdown() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Usage by Category</h3>
        <p className="text-sm text-gray-500 mt-1">Total active users by AI tool category</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis type="number" stroke="#6b7280" style={{ fontSize: '12px' }} />
          <YAxis dataKey="category" type="category" stroke="#6b7280" style={{ fontSize: '12px' }} width={120} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
          />
          <Bar dataKey="value" fill="#10b981" radius={[0, 8, 8, 0]} name="Active Users" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
