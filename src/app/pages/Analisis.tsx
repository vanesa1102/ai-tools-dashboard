import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from '../components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const timeSeriesData = [
  { date: 'Ene 1', sessions: 245, avgTime: 22 },
  { date: 'Ene 8', sessions: 312, avgTime: 25 },
  { date: 'Ene 15', sessions: 389, avgTime: 28 },
  { date: 'Ene 22', sessions: 445, avgTime: 26 },
  { date: 'Ene 29', sessions: 521, avgTime: 30 },
  { date: 'Feb 5', sessions: 598, avgTime: 32 },
  { date: 'Feb 12', sessions: 645, avgTime: 29 },
  { date: 'Feb 19', sessions: 712, avgTime: 31 },
];

const departmentData = [
  { name: 'Marketing', value: 35, users: 8500 },
  { name: 'Desarrollo', value: 28, users: 6800 },
  { name: 'Diseño', value: 18, users: 4400 },
  { name: 'Ventas', value: 12, users: 2900 },
  { name: 'Soporte', value: 7, users: 1700 },
];

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const metrics = [
  { name: 'Tasa de Adopción', value: '84.2%', change: 5.2, trend: 'up' },
  { name: 'Tiempo de Sesión Promedio', value: '28.5 min', change: 12.3, trend: 'up' },
  { name: 'Tasa de Retención', value: '92.8%', change: -2.1, trend: 'down' },
  { name: 'Satisfacción Usuario', value: '4.6/5', change: 0.3, trend: 'up' },
  { name: 'Tickets de Soporte', value: '148', change: -15.4, trend: 'down' },
  { name: 'ROI Mensual', value: '$42,500', change: 8.7, trend: 'up' },
];

export function Analisis() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Análisis Detallado</h2>
        <p className="text-gray-600">Métricas profundas y tendencias de uso de herramientas IA</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-start justify-between mb-2">
              <p className="text-sm text-gray-600">{metric.name}</p>
              {metric.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-600" />}
              {metric.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-600" />}
              {metric.trend === 'neutral' && <Minus className="w-4 h-4 text-gray-600" />}
            </div>
            <p className="text-2xl font-semibold text-gray-900 mb-1">{metric.value}</p>
            <p className={`text-sm font-medium ${
              metric.change > 0 ? 'text-green-600' : metric.change < 0 ? 'text-red-600' : 'text-gray-600'
            }`}>
              {metric.change > 0 ? '+' : ''}{metric.change}% vs mes anterior
            </p>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Line Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Tendencia de Uso Semanal</h3>
          <p className="text-sm text-gray-500 mb-6">Sesiones y tiempo promedio por semana</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '12px' }} />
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
              <Line type="monotone" dataKey="sessions" stroke="#8b5cf6" strokeWidth={2} name="Sesiones" />
              <Line type="monotone" dataKey="avgTime" stroke="#3b82f6" strokeWidth={2} name="Tiempo Avg (min)" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Pie Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Uso por Departamento</h3>
          <p className="text-sm text-gray-500 mb-6">Distribución de usuarios activos</p>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Department Details */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Detalles por Departamento</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Departamento</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Usuarios Activos</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">% del Total</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Herramienta Principal</th>
              </tr>
            </thead>
            <tbody>
              {departmentData.map((dept, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                    <span className="font-medium text-gray-900">{dept.name}</span>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{dept.users.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-700">{dept.value}%</td>
                  <td className="py-3 px-4 text-gray-700">
                    {index === 0 && 'ChatGPT'}
                    {index === 1 && 'GitHub Copilot'}
                    {index === 2 && 'MidJourney'}
                    {index === 3 && 'Jasper'}
                    {index === 4 && 'Notion AI'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
