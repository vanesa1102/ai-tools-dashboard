import type { DashboardData, ExecutiveSummaryData } from '../types';
import { dashboardDataByPeriod, TimePeriod } from '../mock/dashboardDataByPeriod';
import { httpClient } from './httpClient';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class AdoptionService {
  /**
   * Fetch dashboard data for a specific time period
   * Usa datos mock (para otras secciones del dashboard)
   */
  static async getDashboardData(period: TimePeriod = '30days'): Promise<DashboardData> {
    await delay(800);
    return dashboardDataByPeriod[period];
  }

  /**
   * Fetch executive summary from API
   * Sin fallback - lanza error si falla
   */
  static async getExecutiveSummary(): Promise<ExecutiveSummaryData> {
    console.log('📡 Fetching executive summary from API...');
    const data = await httpClient.get<ExecutiveSummaryData>('/executive-summary');
    console.log('✅ Executive summary fetched successfully');
    return data;
  }

  /**
   * Fetch tools summary from API
   * Sin fallback - lanza error si falla
   */
  static async getToolsSummary() {
    console.log('📡 Fetching tools summary from API...');
    const data = await httpClient.get<Array<{
      id: number;
      tool: string;
      category: string;
      daily: number;
      frequent: number;
      low: number;
      noUse: number;
      totalUsers: number;
    }>>('/tools-summary');
    console.log('✅ Tools summary fetched successfully');
    return data;
  }

  /**
   * Fetch KPIs from API
   * Sin fallback - lanza error si falla
   */
  static async getKPIs() {
    console.log('📡 Fetching KPIs from API...');
    const data = await httpClient.get<{
      totalActiveUsers: number;
      adoptionRate: number;
      activeTools: number;
      engagementScore: number;
      changes: {
        totalActiveUsers: number;
        adoptionRate: number;
        activeTools: number;
        engagementScore: number;
      };
    }>('/kpis');
    console.log('✅ KPIs fetched successfully');
    return data;
  }

  /**
   * Fetch adoption trend from API
   * Sin fallback - lanza error si falla
   */
  static async getAdoptionTrend(period: TimePeriod = '30days') {
    console.log(`📡 Fetching adoption trend for ${period} from API...`);
    const endpoint = `/adoption-trend-${period}`;
    const data = await httpClient.get<Array<{
      id: number;
      period: string;
      month: string;
      ChatGPT: number;
      Gemini: number;
      Notebook: number;
      Windsurf: number;
      Cursor: number;
      Copilot: number;
    }>>(endpoint);
    console.log('✅ Adoption trend fetched successfully');
    return data;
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

  /**
   * Fetch coding tools evolution from API
   */
  static async getCodingToolsEvolution(period: TimePeriod = '30days') {
    console.log(`📡 Fetching coding tools evolution for ${period} from API...`);
    const endpoint = `/coding-tools-evolution-${period}`;
    const data = await httpClient.get<Array<{
      id: number;
      period: string;
      month: string;
      noUse: number;
      low: number;
      frequent: number;
      daily: number;
    }>>(endpoint);
    console.log('✅ Coding tools evolution fetched successfully');
    return data;
  }

  /**
   * Fetch general tools evolution from API
   */
  static async getGeneralToolsEvolution(period: TimePeriod = '30days') {
    console.log(`📡 Fetching general tools evolution for ${period} from API...`);
    const endpoint = `/general-tools-evolution-${period}`;
    const data = await httpClient.get<Array<{
      id: number;
      period: string;
      month: string;
      noUse: number;
      low: number;
      frequent: number;
      daily: number;
    }>>(endpoint);
    console.log('✅ General tools evolution fetched successfully');
    return data;
  }

  /**
   * Fetch tool comparison from API
   * No depende del período de tiempo
   */
  static async getToolComparison() {
    console.log('📡 Fetching tool comparison from API...');
    const data = await httpClient.get<Array<{
      id: number;
      tool: string;
      users: number;
      engagement: number;
      category: string;
    }>>('/tool-comparison');
    console.log('✅ Tool comparison fetched successfully');
    return data;
  }

  /**
   * Fetch category usage from API
   * No depende del período de tiempo
   */
  static async getCategoryUsage() {
    console.log('📡 Fetching category usage from API...');
    const data = await httpClient.get<Array<{
      id: number;
      category: string;
      value: number;
    }>>('/category-usage');
    console.log('✅ Category usage fetched successfully');
    return data;
  }

  /**
   * Fetch top stats from API
   * No depende del período de tiempo
   */
  static async getTopStats() {
    console.log('📡 Fetching top stats from API...');
    const data = await httpClient.get<{
      mostPopular: { tool: string; users: number };
      fastestGrowing: { tool: string; users: number; growth: number };
      avgSessionTime: { minutes: number; change: number };
    }>('/top-stats');
    console.log('✅ Top stats fetched successfully');
    return data;
  }
}