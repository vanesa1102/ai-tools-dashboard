import { useState, useEffect, useCallback, useRef } from 'react';
import { AdoptionService } from '../services/adoptionService';
import { TimePeriod } from '../mock/dashboardDataByPeriod';
import type { UsageLevelEvolution } from '../types';

interface UseToolsEvolutionResult {
  codingTools: UsageLevelEvolution[] | null;
  generalTools: UsageLevelEvolution[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

interface CachedToolsData {
  coding: UsageLevelEvolution[];
  general: UsageLevelEvolution[];
}

export function useToolsEvolution(period: TimePeriod = '30days', enabled: boolean = true): UseToolsEvolutionResult {
  const [codingTools, setCodingTools] = useState<UsageLevelEvolution[] | null>(null);
  const [generalTools, setGeneralTools] = useState<UsageLevelEvolution[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Cache: almacena datos por período
  const cache = useRef<Record<TimePeriod, CachedToolsData>>({} as Record<TimePeriod, CachedToolsData>);
  const hasFetchedRef = useRef<Record<TimePeriod, boolean>>({} as Record<TimePeriod, boolean>);

  const fetchData = useCallback(async () => {
    // Si ya tenemos datos en cache para este período, usarlos
    if (cache.current[period]) {
      console.log(`✅ Using cached tools evolution data for ${period}`);
      setCodingTools(cache.current[period].coding);
      setGeneralTools(cache.current[period].general);
      setLoading(false);
      return;
    }

    // Si ya se hizo fetch para este período, no repetir
    if (hasFetchedRef.current[period]) return;

    try {
      setLoading(true);
      setError(null);

      const [coding, general] = await Promise.all([
        AdoptionService.getCodingToolsEvolution(period),
        AdoptionService.getGeneralToolsEvolution(period),
      ]);

      // Guardar en cache
      cache.current[period] = { coding, general };
      hasFetchedRef.current[period] = true;
      setCodingTools(coding);
      setGeneralTools(general);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch tools evolution');
      setError(error);
      console.error('Error fetching tools evolution:', error);
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    if (enabled) {
      fetchData();
    }
  }, [enabled, fetchData]);

  return { codingTools, generalTools, loading, error, refetch: fetchData };
}
