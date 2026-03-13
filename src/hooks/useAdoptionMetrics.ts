import { useState, useEffect } from 'react';
import { AdoptionService } from '../services/adoptionService';
import { TimePeriod } from '../mock/dashboardDataByPeriod';
import type { DashboardData } from '../types';

interface UseAdoptionMetricsResult {
  data: DashboardData | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  period: TimePeriod;
  setPeriod: (period: TimePeriod) => void;
}

/**
 * Custom hook for managing AI adoption metrics
 * Handles data fetching, loading states, and error handling
 */
export function useAdoptionMetrics(): UseAdoptionMetricsResult {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [period, setPeriod] = useState<TimePeriod>('30days');

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const dashboardData = await AdoptionService.getDashboardData(period);
      setData(dashboardData);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch data'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [period]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    period,
    setPeriod,
  };
}
