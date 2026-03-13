// Core domain types for AI adoption metrics

export type UsageLevel = 'No Use' | 'Low' | 'Frequent' | 'Daily';

export type ToolCategory = 'Coding Tools' | 'General Tools';

export type TimePeriod = '30days' | '90days' | '6months';

export interface Tool {
  id: string;
  name: string;
  category: ToolCategory;
  description?: string;
}

export interface UserToolUsage {
  userId: string;
  userName: string;
  month: string;
  toolUsage: {
    [toolName: string]: UsageLevel;
  };
}

export interface AdoptionRecord {
  month: string;
  [toolName: string]: number | string;
}

export interface ToolUsage {
  tool: string;
  users: number;
  engagement: number;
  category?: ToolCategory;
}

export interface CategoryUsage {
  category: string;
  value: number;
}

export interface UsageLevelDistribution {
  tool: string;
  noUse: number;
  low: number;
  frequent: number;
  daily: number;
}

export interface KPIMetrics {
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
}

export interface ExecutiveSummaryData {
  teamSize: number;
  dailyUsers: number;
  dailyPercentage: number;
  dailyChange: number;
  frequentUsers: number;
  frequentPercentage: number;
  frequentChange: number;
  lowUsers: number;
  lowPercentage: number;
  lowChange: number;
  noUseUsers: number;
  noUsePercentage: number;
  noUseChange: number;
  adoptionRate: number;
  lastUpdated: string;
}

export interface UsageLevelEvolution {
  month: string;
  noUse: number;
  low: number;
  frequent: number;
  daily: number;
}

export interface DashboardData {
  kpis: KPIMetrics;
  executiveSummary: ExecutiveSummaryData;
  adoptionTrend: AdoptionRecord[];
  toolComparison: ToolUsage[];
  categoryBreakdown: CategoryUsage[];
  usageLevelDistribution: UsageLevelDistribution[];
  codingToolsEvolution: UsageLevelEvolution[];
  generalToolsEvolution: UsageLevelEvolution[];
  topStats: {
    mostPopular: { tool: string; users: number };
    fastestGrowing: { tool: string; users: number; growth: number };
    avgSessionTime: { minutes: number; change: number };
  };
}

// Available tools
export const TOOLS = {
  coding: [
    { id: 'windsurf', name: 'Windsurf', category: 'Coding Tools' as ToolCategory },
    { id: 'cursor', name: 'Cursor', category: 'Coding Tools' as ToolCategory },
    { id: 'copilot', name: 'Copilot', category: 'Coding Tools' as ToolCategory },
  ],
  general: [
    { id: 'chatgpt', name: 'ChatGPT', category: 'General Tools' as ToolCategory },
    { id: 'gemini', name: 'Gemini', category: 'General Tools' as ToolCategory },
    { id: 'notebook', name: 'Notebook', category: 'General Tools' as ToolCategory },
  ],
} as const;
