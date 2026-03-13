import type { DashboardData } from '../types';

export type TimePeriod = '30days' | '90days' | '12months' | 'alltime';

// Helper function to calculate users by usage level
// Daily = 100% engagement, Frequent = 75%, Low = 40%, No Use = 0%
const calculateEngagement = (daily: number, frequent: number, low: number): number => {
  const total = daily + frequent + low;
  if (total === 0) return 0;
  return Math.round((daily * 1.0 + frequent * 0.75 + low * 0.4) * total);
};

// Data for Last 30 Days (Weekly breakdown)
const data30Days: DashboardData = {
  kpis: {
    totalActiveUsers: 156,
    adoptionRate: 78.0,
    activeTools: 6,
    engagementScore: 68.5,
    changes: {
      totalActiveUsers: 8.3,
      adoptionRate: 5.2,
      activeTools: 0,
      engagementScore: 3.1,
    },
  },
  adoptionTrend: [
    { month: 'Week 1', ChatGPT: 98, Gemini: 45, Notebook: 32, Windsurf: 28, Cursor: 52, Copilot: 67 },
    { month: 'Week 2', ChatGPT: 102, Gemini: 48, Notebook: 35, Windsurf: 31, Cursor: 55, Copilot: 70 },
    { month: 'Week 3', ChatGPT: 108, Gemini: 52, Notebook: 38, Windsurf: 34, Cursor: 58, Copilot: 73 },
    { month: 'Week 4', ChatGPT: 115, Gemini: 56, Notebook: 42, Windsurf: 38, Cursor: 62, Copilot: 78 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 115, engagement: 95, category: 'General Tools' },
    { tool: 'Copilot', users: 78, engagement: 68, category: 'Coding Tools' },
    { tool: 'Cursor', users: 62, engagement: 54, category: 'Coding Tools' },
    { tool: 'Gemini', users: 56, engagement: 42, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 28, category: 'General Tools' },
    { tool: 'Windsurf', users: 38, engagement: 31, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 213 }, // ChatGPT + Gemini + Notebook
    { category: 'Coding Tools', value: 178 }, // Windsurf + Cursor + Copilot
  ],
  usageLevelDistribution: [
    { tool: 'ChatGPT', noUse: 41, low: 28, frequent: 45, daily: 42 },
    { tool: 'Copilot', noUse: 78, low: 22, frequent: 32, daily: 24 },
    { tool: 'Cursor', noUse: 94, low: 18, frequent: 26, daily: 18 },
    { tool: 'Gemini', noUse: 100, low: 16, frequent: 24, daily: 16 },
    { tool: 'Notebook', noUse: 114, low: 14, frequent: 18, daily: 10 },
    { tool: 'Windsurf', noUse: 118, low: 12, frequent: 16, daily: 10 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 115 },
    fastestGrowing: { tool: 'Windsurf', users: 38, growth: 35 },
    avgSessionTime: { minutes: 42.3, change: 12 },
  },
};

// Data for Last 90 Days (Monthly breakdown)
const data90Days: DashboardData = {
  kpis: {
    totalActiveUsers: 178,
    adoptionRate: 89.0,
    activeTools: 6,
    engagementScore: 72.8,
    changes: {
      totalActiveUsers: 14.1,
      adoptionRate: 8.7,
      activeTools: 0,
      engagementScore: 6.3,
    },
  },
  adoptionTrend: [
    { month: 'Jun', ChatGPT: 85, Gemini: 38, Notebook: 25, Windsurf: 18, Cursor: 42, Copilot: 58 },
    { month: 'Jul', ChatGPT: 98, Gemini: 45, Notebook: 32, Windsurf: 28, Cursor: 52, Copilot: 67 },
    { month: 'Aug', ChatGPT: 115, Gemini: 56, Notebook: 42, Windsurf: 38, Cursor: 62, Copilot: 78 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 115, engagement: 95, category: 'General Tools' },
    { tool: 'Copilot', users: 78, engagement: 68, category: 'Coding Tools' },
    { tool: 'Cursor', users: 62, engagement: 54, category: 'Coding Tools' },
    { tool: 'Gemini', users: 56, engagement: 42, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 28, category: 'General Tools' },
    { tool: 'Windsurf', users: 38, engagement: 31, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 213 },
    { category: 'Coding Tools', value: 178 },
  ],
  usageLevelDistribution: [
    { tool: 'ChatGPT', noUse: 41, low: 28, frequent: 45, daily: 42 },
    { tool: 'Copilot', noUse: 78, low: 22, frequent: 32, daily: 24 },
    { tool: 'Cursor', noUse: 94, low: 18, frequent: 26, daily: 18 },
    { tool: 'Gemini', noUse: 100, low: 16, frequent: 24, daily: 16 },
    { tool: 'Notebook', noUse: 114, low: 14, frequent: 18, daily: 10 },
    { tool: 'Windsurf', noUse: 118, low: 12, frequent: 16, daily: 10 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 115 },
    fastestGrowing: { tool: 'Windsurf', users: 38, growth: 111 },
    avgSessionTime: { minutes: 45.7, change: 18 },
  },
};

// Data for Last 12 Months
const data12Months: DashboardData = {
  kpis: {
    totalActiveUsers: 200,
    adoptionRate: 100.0,
    activeTools: 6,
    engagementScore: 81.2,
    changes: {
      totalActiveUsers: 135.3,
      adoptionRate: 42.9,
      activeTools: 200.0,
      engagementScore: 28.4,
    },
  },
  adoptionTrend: [
    { month: 'Jan', ChatGPT: 12, Gemini: 5, Notebook: 3, Windsurf: 0, Cursor: 8, Copilot: 15 },
    { month: 'Feb', ChatGPT: 25, Gemini: 10, Notebook: 6, Windsurf: 0, Cursor: 15, Copilot: 22 },
    { month: 'Mar', ChatGPT: 38, Gemini: 15, Notebook: 10, Windsurf: 2, Cursor: 22, Copilot: 30 },
    { month: 'Apr', ChatGPT: 52, Gemini: 22, Notebook: 14, Windsurf: 5, Cursor: 28, Copilot: 38 },
    { month: 'May', ChatGPT: 68, Gemini: 30, Notebook: 18, Windsurf: 10, Cursor: 35, Copilot: 48 },
    { month: 'Jun', ChatGPT: 85, Gemini: 38, Notebook: 25, Windsurf: 18, Cursor: 42, Copilot: 58 },
    { month: 'Jul', ChatGPT: 98, Gemini: 45, Notebook: 32, Windsurf: 28, Cursor: 52, Copilot: 67 },
    { month: 'Aug', ChatGPT: 115, Gemini: 56, Notebook: 42, Windsurf: 38, Cursor: 62, Copilot: 78 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 115, engagement: 95, category: 'General Tools' },
    { tool: 'Copilot', users: 78, engagement: 68, category: 'Coding Tools' },
    { tool: 'Cursor', users: 62, engagement: 54, category: 'Coding Tools' },
    { tool: 'Gemini', users: 56, engagement: 42, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 28, category: 'General Tools' },
    { tool: 'Windsurf', users: 38, engagement: 31, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 213 },
    { category: 'Coding Tools', value: 178 },
  ],
  usageLevelDistribution: [
    { tool: 'ChatGPT', noUse: 41, low: 28, frequent: 45, daily: 42 },
    { tool: 'Copilot', noUse: 78, low: 22, frequent: 32, daily: 24 },
    { tool: 'Cursor', noUse: 94, low: 18, frequent: 26, daily: 18 },
    { tool: 'Gemini', noUse: 100, low: 16, frequent: 24, daily: 16 },
    { tool: 'Notebook', noUse: 114, low: 14, frequent: 18, daily: 10 },
    { tool: 'Windsurf', noUse: 118, low: 12, frequent: 16, daily: 10 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 115 },
    fastestGrowing: { tool: 'Windsurf', users: 38, growth: 1800 },
    avgSessionTime: { minutes: 52.4, change: 336 },
  },
};

// Data for All Time (Since inception)
const dataAllTime: DashboardData = {
  kpis: {
    totalActiveUsers: 200,
    adoptionRate: 100.0,
    activeTools: 6,
    engagementScore: 81.2,
    changes: {
      totalActiveUsers: 1900.0,
      adoptionRate: 1900.0,
      activeTools: 500.0,
      engagementScore: 712.0,
    },
  },
  adoptionTrend: [
    { month: '2023 Q4', ChatGPT: 8, Gemini: 2, Notebook: 1, Windsurf: 0, Cursor: 5, Copilot: 10 },
    { month: '2024 Q1', ChatGPT: 38, Gemini: 15, Notebook: 10, Windsurf: 2, Cursor: 22, Copilot: 30 },
    { month: '2024 Q2', ChatGPT: 85, Gemini: 38, Notebook: 25, Windsurf: 18, Cursor: 42, Copilot: 58 },
    { month: '2024 Q3', ChatGPT: 115, Gemini: 56, Notebook: 42, Windsurf: 38, Cursor: 62, Copilot: 78 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 115, engagement: 95, category: 'General Tools' },
    { tool: 'Copilot', users: 78, engagement: 68, category: 'Coding Tools' },
    { tool: 'Cursor', users: 62, engagement: 54, category: 'Coding Tools' },
    { tool: 'Gemini', users: 56, engagement: 42, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 28, category: 'General Tools' },
    { tool: 'Windsurf', users: 38, engagement: 31, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 213 },
    { category: 'Coding Tools', value: 178 },
  ],
  usageLevelDistribution: [
    { tool: 'ChatGPT', noUse: 41, low: 28, frequent: 45, daily: 42 },
    { tool: 'Copilot', noUse: 78, low: 22, frequent: 32, daily: 24 },
    { tool: 'Cursor', noUse: 94, low: 18, frequent: 26, daily: 18 },
    { tool: 'Gemini', noUse: 100, low: 16, frequent: 24, daily: 16 },
    { tool: 'Notebook', noUse: 114, low: 14, frequent: 18, daily: 10 },
    { tool: 'Windsurf', noUse: 118, low: 12, frequent: 16, daily: 10 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 115 },
    fastestGrowing: { tool: 'Windsurf', users: 38, growth: 3700 },
    avgSessionTime: { minutes: 52.4, change: 524 },
  },
};

export const dashboardDataByPeriod: Record<TimePeriod, DashboardData> = {
  '30days': data30Days,
  '90days': data90Days,
  '12months': data12Months,
  'alltime': dataAllTime,
};
