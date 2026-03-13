import type { DashboardData } from '../types';
import { dashboardDataByPeriod, TimePeriod } from '../mock/dashboardDataByPeriod';

/**
 * Service layer for AI adoption metrics
 * Simulates API calls and data fetching
 */

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class AdoptionService {
  /**
   * Fetch dashboard data for a specific time period
   * In production, this would call a real API endpoint
   */
  static async getDashboardData(period: TimePeriod = '30days'): Promise<DashboardData> {
    await delay(800); // Simulate API latency
    return dashboardDataByPeriod[period];
  }

  /**
   * Calculate derived metrics from raw data
   */
  static calculateMetrics(data: DashboardData) {
    const totalUsers = data.kpis.totalActiveUsers;
    const avgEngagement = data.toolComparison.reduce((sum, tool) => sum + tool.engagement, 0) / data.toolComparison.length;
    
    return {
      totalUsers,
      avgEngagement: Math.round(avgEngagement),
      toolCount: data.toolComparison.length,
      categoryCount: data.categoryBreakdown.length,
    };
  }
}
