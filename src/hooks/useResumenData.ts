import { useState, useEffect, useCallback } from 'react';
import { AdoptionService } from '../services/adoptionService';
import type { ExecutiveSummaryData } from '../types';

interface ToolSummary {
  id: number;
  tool: string;
  category: string;
  daily: number;
  frequent: number;
  low: number;
  noUse: number;
  totalUsers: number;
}

interface UseResumenDataResult {
  executiveSummary: ExecutiveSummaryData | null;
  toolsSummary: ToolSummary[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useResumenData(): UseResumenDataResult {
  const [executiveSummary, setExecutiveSummary] = useState<ExecutiveSummaryData | null>(null);
  const [toolsSummary, setToolsSummary] = useState<ToolSummary[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [summaryData, toolsData] = await Promise.all([
        AdoptionService.getExecutiveSummary(),
        AdoptionService.getToolsSummary(),
      ]);
      
      setExecutiveSummary(summaryData);
      setToolsSummary(toolsData);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to fetch resumen data');
      setError(error);
      console.error('Error fetching resumen data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    executiveSummary,
    toolsSummary,
    loading,
    error,
    refetch: fetchData,
  };
}
