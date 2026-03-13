import { useState, useEffect, useCallback } from 'react';
import { AdoptionService } from '../services/adoptionService';
import type { ToolUsage, CategoryUsage } from '../types';

interface TopStats {
  mostPopular: { tool: string; users: number };
  fastestGrowing: { tool: string; users: number; growth: number };
  avgSessionTime: { minutes: number; change: number };
}

interface UseStaticChartsResult {
  toolComparison: ToolUsage[] | null;
  categoryUsage: CategoryUsage[] | null;
  topStats: TopStats | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/**
 * Hook para gráficas estáticas que no dependen del filtro de tiempo
 * Se cargan una sola vez al montar el componente
 */
export function useStaticCharts(enabled: boolean = true): UseStaticChartsResult {
  const [toolComparison, setToolComparison] = useState<ToolUsage[] | null>(null);
  const [categoryUsage, setCategoryUsage] = useState<CategoryUsage[] | null>(null);
  const [topStats, setTopStats] = useState<TopStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [hasFetched, setHasFetched] = useState(false);

  const fetchData = useCallback(async () => {
    if (hasFetched) return;
    
    try {
      setLoading(true);
      setError(null);

      const [comparison, usage, stats] = await Promise.all([
        AdoptionService.getToolComparison(),
        AdoptionService.getCategoryUsage(),
        AdoptionService.getTopStats(),
      ]);

      setToolComparison(comparison);
      setCategoryUsage(usage);
      setTopStats(stats);
      setHasFetched(true);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch static charts data');
      setError(error);
      console.error('Error fetching static charts:', error);
    } finally {
      setLoading(false);
    }
  }, [hasFetched]);

  useEffect(() => {
    if (enabled && !hasFetched) {
      fetchData();
    }
  }, [enabled, fetchData, hasFetched]);

  return { toolComparison, categoryUsage, topStats, loading, error, refetch: fetchData };
}
