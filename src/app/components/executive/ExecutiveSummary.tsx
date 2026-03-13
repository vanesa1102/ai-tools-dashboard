import { Users, TrendingUp, Clock, AlertCircle, CheckCircle, Target } from 'lucide-react';
import { Card } from '../ui/card';
import { useTranslation } from '../../../contexts/LanguageContext';

interface ExecutiveSummaryProps {
  teamSize: number;
  dailyUsers: number;
  dailyPercentage: number;
  dailyChange: number;
  frequentUsers: number;
  frequentPercentage: number;
  frequentChange: number;
  lowUsers: number;
  lowPercentage: number;
  lowChange: number;
  noUseUsers: number;
  noUsePercentage: number;
  noUseChange: number;
  adoptionRate: number;
  lastUpdated: string;
}

export function ExecutiveSummary({
  teamSize,
  dailyUsers,
  dailyPercentage,
  dailyChange,
  frequentUsers,
  frequentPercentage,
  frequentChange,
  lowUsers,
  lowPercentage,
  lowChange,
  noUseUsers,
  noUsePercentage,
  noUseChange,
  adoptionRate,
  lastUpdated,
}: ExecutiveSummaryProps) {
  const { t } = useTranslation();

  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-2 border-blue-200 dark:border-blue-900">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {t.executive.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {t.executive.lastMonthStatus} - {lastUpdated}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          {t.executive.updatedAgo}
        </div>
      </div>

      {/* Main Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {/* Team Size */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t.executive.teamSize}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{teamSize.toLocaleString()}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t.executive.totalEmployees}</p>
        </div>

        {/* Daily Users */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <span className={`text-sm font-medium ${dailyChange >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {dailyChange >= 0 ? '↗' : '↘'} {dailyChange >= 0 ? '+' : ''}{dailyChange}%
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t.executive.dailyUsers}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {dailyUsers.toLocaleString()} <span className="text-lg text-gray-500">({dailyPercentage}%)</span>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t.executive.dailyUsersDesc}</p>
        </div>

        {/* Frequent Users */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className={`text-sm font-medium ${frequentChange >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {frequentChange >= 0 ? '↗' : '↘'} {frequentChange >= 0 ? '+' : ''}{frequentChange}%
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t.executive.frequentUsers}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {frequentUsers.toLocaleString()} <span className="text-lg text-gray-500">({frequentPercentage}%)</span>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t.executive.frequentUsersDesc}</p>
        </div>

        {/* Low Users */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <span className={`text-sm font-medium ${lowChange >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {lowChange >= 0 ? '↗' : '↘'} {lowChange >= 0 ? '+' : ''}{lowChange}%
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t.executive.lowUsers}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {lowUsers.toLocaleString()} <span className="text-lg text-gray-500">({lowPercentage}%)</span>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t.executive.lowUsersDesc}</p>
        </div>

        {/* No Use Users */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <span className={`text-sm font-medium ${noUseChange <= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {noUseChange <= 0 ? '↘' : '↗'} {noUseChange <= 0 ? '' : '+'}{noUseChange}%
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{t.executive.noUse}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {noUseUsers.toLocaleString()} <span className="text-lg text-gray-500">({noUsePercentage}%)</span>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{t.executive.noUseDesc}</p>
        </div>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* High Adoption */}
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t.executive.highAdoption}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-bold">{adoptionRate}%</span> {t.executive.highAdoptionDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Daily Users Growth */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t.executive.dailyGrowth}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {t.executive.dailyGrowthDesc} <span className="font-bold">{dailyChange}%</span> {t.executive.dailyGrowthDesc2}
              </p>
            </div>
          </div>
        </div>

        {/* Opportunity */}
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Target className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{t.executive.opportunity}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-bold">{noUseUsers}</span> {t.executive.opportunityDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
