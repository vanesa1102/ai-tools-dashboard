import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AdoptionService } from '../adoptionService';
import * as httpClient from '../httpClient';

vi.mock('../httpClient');

describe('AdoptionService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getExecutiveSummary', () => {
    it('should fetch executive summary successfully', async () => {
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

      vi.spyOn(httpClient, 'httpClient').mockResolvedValue({
        get: vi.fn().mockResolvedValue(mockData),
      } as any);

      const result = await AdoptionService.getExecutiveSummary();

      expect(result).toEqual(mockData);
    });
  });

  describe('getToolsSummary', () => {
    it('should fetch tools summary successfully', async () => {
      const mockData = [
        {
          tool: 'ChatGPT',
          category: 'General Tools',
          daily: 85,
          frequent: 28,
          low: 12,
          totalUsers: 125,
        },
        {
          tool: 'Copilot',
          category: 'Coding Tools',
          daily: 42,
          frequent: 18,
          low: 8,
          totalUsers: 68,
        },
      ];

      vi.spyOn(httpClient, 'httpClient').mockResolvedValue({
        get: vi.fn().mockResolvedValue(mockData),
      } as any);

      const result = await AdoptionService.getToolsSummary();

      expect(result).toEqual(mockData);
      expect(result).toHaveLength(2);
    });
  });

  describe('getKPIs', () => {
    it('should fetch KPIs successfully', async () => {
      const mockData = {
        totalActiveUsers: 145,
        adoptionRate: 96.7,
        activeTools: 6,
        engagementScore: 8.5,
        totalActiveUsersChange: 12.5,
        adoptionRateChange: 5.2,
        activeToolsChange: 0,
        engagementScoreChange: 0.8,
      };

      vi.spyOn(httpClient, 'httpClient').mockResolvedValue({
        get: vi.fn().mockResolvedValue(mockData),
      } as any);

      const result = await AdoptionService.getKPIs();

      expect(result).toEqual(mockData);
      expect(result.totalActiveUsers).toBe(145);
      expect(result.adoptionRate).toBe(96.7);
    });
  });

  describe('getAdoptionTrend', () => {
    it('should fetch adoption trend for 30 days', async () => {
      const mockData = [
        { date: '2024-01', Windsurf: 28, Cursor: 35, Copilot: 42 },
        { date: '2024-02', Windsurf: 32, Cursor: 38, Copilot: 45 },
      ];

      vi.spyOn(httpClient, 'httpClient').mockResolvedValue({
        get: vi.fn().mockResolvedValue(mockData),
      } as any);

      const result = await AdoptionService.getAdoptionTrend('30days');

      expect(result).toEqual(mockData);
      expect(result).toHaveLength(2);
    });

    it('should fetch adoption trend for 90 days', async () => {
      const mockData = [
        { date: '2024-01', Windsurf: 28, Cursor: 35, Copilot: 42 },
      ];

      vi.spyOn(httpClient, 'httpClient').mockResolvedValue({
        get: vi.fn().mockResolvedValue(mockData),
      } as any);

      const result = await AdoptionService.getAdoptionTrend('90days');

      expect(result).toEqual(mockData);
    });
  });
});
