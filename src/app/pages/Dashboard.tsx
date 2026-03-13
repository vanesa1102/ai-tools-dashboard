import { useAdoptionMetrics } from '../../hooks/useAdoptionMetrics';
import { useTranslation } from '../../contexts/LanguageContext';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { DashboardSkeleton } from '../components/layout/DashboardSkeleton';
import { ErrorState } from '../components/layout/ErrorState';
import { EmptyState } from '../components/layout/EmptyState';
import { KPISection } from '../components/kpi/KPISection';
import { AdoptionTrendChart } from '../components/charts/AdoptionTrendChart';
import { ToolComparisonChart } from '../components/charts/ToolComparisonChart';
import { CategoryUsageChart } from '../components/charts/CategoryUsageChart';
import { CodingToolsEvolutionChart } from '../components/charts/CodingToolsEvolutionChart';
import { GeneralToolsEvolutionChart } from '../components/charts/GeneralToolsEvolutionChart';
import { StatsCard } from '../components/stats/StatsCard';
import { TimeFilter } from '../components/layout/TimeFilter';

export function Dashboard() {
  const { data, loading, error, refetch, period, setPeriod } = useAdoptionMetrics();
  const { t } = useTranslation();

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  if (!data) {
    return <EmptyState />;
  }

  return (
    <DashboardLayout>
      {/* Header with Title and Time Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.dashboard.title}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{t.dashboard.subtitle}</p>
        </div>
        <TimeFilter value={period} onChange={setPeriod} />
      </div>

      {/* KPI Cards */}
      <KPISection metrics={data.kpis} />

      {/* Charts Grid */}
      <div className="space-y-6">
        <AdoptionTrendChart data={data.adoptionTrend} loading={loading} />
        
        {/* Evolution Charts by Category */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CodingToolsEvolutionChart data={data.codingToolsEvolution} loading={loading} />
          <GeneralToolsEvolutionChart data={data.generalToolsEvolution} loading={loading} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ToolComparisonChart data={data.toolComparison} loading={loading} />
          <CategoryUsageChart data={data.categoryBreakdown} loading={loading} />
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatsCard
          title={t.dashboard.mostPopular}
          value={data.topStats.mostPopular.tool}
          subtitle={`${data.topStats.mostPopular.users.toLocaleString()} ${t.dashboard.activeUsersCount}`}
          badge={{ text: t.common.top, variant: 'purple' }}
        />
        <StatsCard
          title={t.dashboard.fastestGrowing}
          value={data.topStats.fastestGrowing.tool}
          subtitle={`${data.topStats.fastestGrowing.users.toLocaleString()} ${t.dashboard.activeUsersCount}`}
          badge={{ text: `+${data.topStats.fastestGrowing.growth}%`, variant: 'green' }}
        />
        <StatsCard
          title={t.dashboard.avgSessionTime}
          value={`${data.topStats.avgSessionTime.minutes} min`}
          subtitle={t.dashboard.perUserPerDay}
          badge={{ text: `+${data.topStats.avgSessionTime.change}%`, variant: 'blue' }}
        />
      </div>
    </DashboardLayout>
  );
}
