import { Users, TrendingUp, Zap, Target } from 'lucide-react';
import { KPICard } from './components/KPICard';
import { AdoptionChart } from './components/AdoptionChart';
import { ToolComparisonChart } from './components/ToolComparisonChart';
import { CategoryBreakdown } from './components/CategoryBreakdown';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">AI Tool Adoption Analytics</h1>
              <p className="text-sm text-gray-500 mt-1">Track and analyze AI tool usage across your organization</p>
            </div>
            <div className="flex items-center gap-2">
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>Last 12 months</option>
                <option>All time</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Active Users"
            value="25,480"
            change={12.5}
            icon={Users}
            iconColor="text-purple-600"
            iconBg="bg-purple-100"
          />
          <KPICard
            title="Adoption Rate"
            value="84.2%"
            change={8.3}
            icon={TrendingUp}
            iconColor="text-blue-600"
            iconBg="bg-blue-100"
          />
          <KPICard
            title="Active AI Tools"
            value="24"
            change={4.2}
            icon={Zap}
            iconColor="text-green-600"
            iconBg="bg-green-100"
          />
          <KPICard
            title="Engagement Score"
            value="92.8"
            change={-2.1}
            icon={Target}
            iconColor="text-orange-600"
            iconBg="bg-orange-100"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          {/* Adoption Trend Chart */}
          <AdoptionChart />
          
          {/* Two Column Layout for Smaller Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ToolComparisonChart />
            <CategoryBreakdown />
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-700">Most Popular Tool</h4>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                Top
              </span>
            </div>
            <p className="text-2xl font-semibold text-gray-900 mb-1">ChatGPT</p>
            <p className="text-sm text-gray-500">8,500 active users</p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-700">Fastest Growing</h4>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                +42%
              </span>
            </div>
            <p className="text-2xl font-semibold text-gray-900 mb-1">MidJourney</p>
            <p className="text-sm text-gray-500">5,600 active users</p>
          </div>

          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-700">Avg. Session Time</h4>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                +15%
              </span>
            </div>
            <p className="text-2xl font-semibold text-gray-900 mb-1">28.5 min</p>
            <p className="text-sm text-gray-500">Per user, per day</p>
          </div>
        </div>
      </main>
    </div>
  );
}
