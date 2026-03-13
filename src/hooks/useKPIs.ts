import { useState, useEffect, useCallback } from 'react';
import { AdoptionService } from '../services/adoptionService';
import type { KPIMetrics } from '../types';

interface UseKPIsResult {
  data: KPIMetrics | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useKPIs(enabled: boolean = true): UseKPIsResult {
  const [data, setData] = useState<KPIMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [hasFetched, setHasFetched] = useState(false);

  const fetchData = useCallback(async () => {
    if (hasFetched) return;
    
    try {
      setLoading(true);
      setError(null);

      const kpis = await AdoptionService.getKPIs();
      setData(kpis);
      setHasFetched(true);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch KPIs');
      setError(error);
      console.error('Error fetching KPIs:', error);
    } finally {
      setLoading(false);
    }
  }, [hasFetched]);

  useEffect(() => {
    if (enabled && !hasFetched) {
      fetchData();
    }
  }, [enabled, fetchData, hasFetched]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}
