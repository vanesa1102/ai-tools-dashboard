import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useResumenData } from '../useResumenData';
import * as adoptionService from '../../services/adoptionService';

// Mock the adoption service
vi.mock('../../services/adoptionService');

describe('useResumenData', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should start with loading state', () => {
    vi.spyOn(adoptionService, 'getExecutiveSummary').mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );
    vi.spyOn(adoptionService, 'getToolsSummary').mockImplementation(
      () => new Promise(() => {})
    );

    const { result } = renderHook(() => useResumenData());

    expect(result.current.loading).toBe(true);
    expect(result.current.executiveSummary).toBeNull();
    expect(result.current.toolsSummary).toBeNull();
  });

  it('should load data successfully', async () => {
    const mockExecutiveSummary = {
      teamSize: 150,
      dailyUsers: 85,
      dailyUsersPercentage: 56.7,
      frequentUsers: 45,
      frequentUsersPercentage: 30,
      lowUsers: 15,
      lowUsersPercentage: 10,
      noUseUsers: 5,
      noUseUsersPercentage: 3.3,
      adoptionRate: 96.7,
      dailyGrowth: 12.5,
      userDistribution: {
        daily: 85,
        frequent: 45,
        low: 15,
        noUse: 5,
      },
    };

    const mockToolsSummary = [
      {
        tool: 'ChatGPT',
        category: 'General Tools',
        daily: 85,
        frequent: 28,
        low: 12,
        totalUsers: 125,
      },
    ];

    vi.spyOn(adoptionService, 'getExecutiveSummary').mockResolvedValue(mockExecutiveSummary);
    vi.spyOn(adoptionService, 'getToolsSummary').mockResolvedValue(mockToolsSummary);

    const { result } = renderHook(() => useResumenData());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.executiveSummary).toEqual(mockExecutiveSummary);
    expect(result.current.toolsSummary).toEqual(mockToolsSummary);
    expect(result.current.error).toBeNull();
  });

  it('should handle errors', async () => {
    const mockError = new Error('Failed to fetch data');
    
    vi.spyOn(adoptionService, 'getExecutiveSummary').mockRejectedValue(mockError);
    vi.spyOn(adoptionService, 'getToolsSummary').mockRejectedValue(mockError);

    const { result } = renderHook(() => useResumenData());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('Failed to fetch data');
    expect(result.current.executiveSummary).toBeNull();
    expect(result.current.toolsSummary).toBeNull();
  });

  it('should refetch data when refetch is called', async () => {
    const mockData = {
      teamSize: 150,
      dailyUsers: 85,
      dailyUsersPercentage: 56.7,
      frequentUsers: 45,
      frequentUsersPercentage: 30,
      lowUsers: 15,
      lowUsersPercentage: 10,
      noUseUsers: 5,
      noUseUsersPercentage: 3.3,
      adoptionRate: 96.7,
      dailyGrowth: 12.5,
      userDistribution: {
        daily: 85,
        frequent: 45,
        low: 15,
        noUse: 5,
      },
    };

    const getExecutiveSummarySpy = vi
      .spyOn(adoptionService, 'getExecutiveSummary')
      .mockResolvedValue(mockData);
    
    vi.spyOn(adoptionService, 'getToolsSummary').mockResolvedValue([]);

    const { result } = renderHook(() => useResumenData());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(getExecutiveSummarySpy).toHaveBeenCalledTimes(1);

    // Call refetch
    result.current.refetch();

    await waitFor(() => {
      expect(getExecutiveSummarySpy).toHaveBeenCalledTimes(2);
    });
  });
});
