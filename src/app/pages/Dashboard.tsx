import { useAdoptionMetrics } from '../../hooks/useAdoptionMetrics';
import { useKPIs } from '../../hooks/useKPIs';
import { useAdoptionTrend } from '../../hooks/useAdoptionTrend';
import { useToolsEvolution } from '../../hooks/useToolsEvolution';
import { useStaticCharts } from '../../hooks/useStaticCharts';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useTranslation } from '../../contexts/LanguageContext';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { ErrorState } from '../components/layout/ErrorState';
import { KPISection } from '../components/kpi/KPISection';
import { AdoptionTrendChart } from '../components/charts/AdoptionTrendChart';
import { ToolComparisonChart } from '../components/charts/ToolComparisonChart';
import { CategoryUsageChart } from '../components/charts/CategoryUsageChart';
import { CodingToolsEvolutionChart } from '../components/charts/CodingToolsEvolutionChart';
import { GeneralToolsEvolutionChart } from '../components/charts/GeneralToolsEvolutionChart';
import { StatsCard } from '../components/stats/StatsCard';
import { TimeFilter } from '../components/layout/TimeFilter';

export function Dashboard() {
  const { period, setPeriod } = useAdoptionMetrics();
  const { t } = useTranslation();

  // Intersection observers para lazy loading
  const kpiObserver = useIntersectionObserver();
  const trendObserver = useIntersectionObserver();
  const evolutionObserver = useIntersectionObserver();
  const staticChartsObserver = useIntersectionObserver();

  // Hooks con lazy loading
  const { data: kpis, error: kpisError, refetch: refetchKPIs } = useKPIs(kpiObserver.hasBeenVisible);
  const { data: adoptionTrend, loading: trendLoading, error: trendError, refetch: refetchTrend } = useAdoptionTrend(period, trendObserver.hasBeenVisible);
  const { codingTools, generalTools, loading: evolutionLoading, error: evolutionError, refetch: refetchEvolution } = useToolsEvolution(period, evolutionObserver.hasBeenVisible);
  const { toolComparison, categoryUsage, topStats, loading: staticLoading, error: staticError, refetch: refetchStatic } = useStaticCharts(staticChartsObserver.hasBeenVisible);

  const combinedError = kpisError || trendError || evolutionError || staticError;
  
  const handleRefetch = async () => {
    await Promise.all([refetchKPIs(), refetchTrend(), refetchEvolution(), refetchStatic()]);
  };

  if (combinedError) {
    return <ErrorState error={combinedError} onRetry={handleRefetch} />;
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

      {/* KPI Cards - Lazy loading */}
      <div ref={kpiObserver.elementRef}>
        {kpis ? (
          <KPISection metrics={kpis} />
        ) : (
          <div className="h-32 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {/* Charts Grid */}
      <div className="space-y-6">
        {/* Adoption Trend - Lazy loading */}
        <div ref={trendObserver.elementRef}>
          <AdoptionTrendChart data={adoptionTrend || []} loading={trendLoading} />
        </div>
        
        {/* Evolution Charts by Category - Lazy loading */}
        <div ref={evolutionObserver.elementRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CodingToolsEvolutionChart data={codingTools || []} loading={evolutionLoading} />
          <GeneralToolsEvolutionChart data={generalTools || []} loading={evolutionLoading} />
        </div>

        {/* Static Charts - Lazy loading */}
        <div ref={staticChartsObserver.elementRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ToolComparisonChart data={toolComparison || []} loading={staticLoading} />
          <CategoryUsageChart data={categoryUsage || []} loading={staticLoading} />
        </div>
      </div>

      {/* Stats Summary - Usa los mismos datos de staticCharts */}
      {topStats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StatsCard
            title={t.dashboard.mostPopular}
            value={topStats.mostPopular.tool}
            subtitle={`${topStats.mostPopular.users.toLocaleString()} ${t.dashboard.activeUsersCount}`}
            badge={{ text: t.common.top, variant: 'purple' }}
          />
          <StatsCard
            title={t.dashboard.fastestGrowing}
            value={topStats.fastestGrowing.tool}
            subtitle={`${topStats.fastestGrowing.users.toLocaleString()} ${t.dashboard.activeUsersCount}`}
            badge={{ text: `+${topStats.fastestGrowing.growth}%`, variant: 'green' }}
          />
          <StatsCard
            title={t.dashboard.avgSessionTime}
            value={`${topStats.avgSessionTime.minutes} min`}
            subtitle={t.dashboard.perUserPerDay}
            badge={{ text: `+${topStats.avgSessionTime.change}%`, variant: 'blue' }}
          />
        </div>
      )}
    </DashboardLayout>
  );
}
