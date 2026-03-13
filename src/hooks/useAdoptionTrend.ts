import { useState, useEffect, useCallback, useRef } from 'react';
import { AdoptionService } from '../services/adoptionService';
import { TimePeriod } from '../mock/dashboardDataByPeriod';
import type { AdoptionRecord } from '../types';

interface UseAdoptionTrendResult {
  data: AdoptionRecord[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useAdoptionTrend(period: TimePeriod = '30days', enabled: boolean = true): UseAdoptionTrendResult {
  const [data, setData] = useState<AdoptionRecord[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  
  // Cache: almacena datos por período
  const cache = useRef<Record<TimePeriod, AdoptionRecord[]>>({} as Record<TimePeriod, AdoptionRecord[]>);
  const hasFetchedRef = useRef<Record<TimePeriod, boolean>>({} as Record<TimePeriod, boolean>);

  const fetchData = useCallback(async () => {
    // Si ya tenemos datos en cache para este período, usarlos
    if (cache.current[period]) {
      console.log(`✅ Using cached data for ${period}`);
      setData(cache.current[period]);
      setLoading(false);
      return;
    }

    // Si ya se hizo fetch para este período, no repetir
    if (hasFetchedRef.current[period]) return;

    try {
      setLoading(true);
      setError(null);
      const trend = await AdoptionService.getAdoptionTrend(period);
      
      // Guardar en cache
      cache.current[period] = trend;
      hasFetchedRef.current[period] = true;
      setData(trend);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch adoption trend');
      setError(error);
      console.error('Error fetching adoption trend:', error);
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    if (enabled) {
      fetchData();
    }
  }, [enabled, fetchData]);

  return { data, loading, error, refetch: fetchData };
}
