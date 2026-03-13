import type { DashboardData } from '../types';

export type TimePeriod = '30days' | '90days' | '6months';

// Data for Last 30 Days (Weekly breakdown)
const data30Days: DashboardData = {
  kpis: {
    totalActiveUsers: 199,
    adoptionRate: 99.5,
    activeTools: 6,
    engagementScore: 85.3,
    changes: {
      totalActiveUsers: 0.5,
      adoptionRate: 0.5,
      activeTools: 0,
      engagementScore: 3.1,
    },
  },
  executiveSummary: {
    teamSize: 200,
    dailyUsers: 165,
    dailyPercentage: 82.5,
    dailyChange: 1.8,
    frequentUsers: 30,
    frequentPercentage: 15.0,
    frequentChange: -6.3,
    lowUsers: 4,
    lowPercentage: 2.0,
    lowChange: -33.3,
    noUseUsers: 1,
    noUsePercentage: 0.5,
    noUseChange: -50.0,
    adoptionRate: 99.5,
    lastUpdated: 'Marzo 2026',
  },
  adoptionTrend: [
    { month: 'Sem 1 Feb', ChatGPT: 98, Gemini: 45, Notebook: 32, Windsurf: 28, Cursor: 42, Copilot: 58 },
    { month: 'Sem 2 Feb', ChatGPT: 105, Gemini: 52, Notebook: 36, Windsurf: 35, Cursor: 46, Copilot: 62 },
    { month: 'Sem 3 Feb', ChatGPT: 115, Gemini: 65, Notebook: 39, Windsurf: 40, Cursor: 50, Copilot: 66 },
    { month: 'Sem 4 Feb', ChatGPT: 125, Gemini: 78, Notebook: 42, Windsurf: 45, Cursor: 52, Copilot: 68 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 125, engagement: 113, category: 'General Tools' },
    { tool: 'Gemini', users: 78, engagement: 70, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 36, category: 'General Tools' },
    { tool: 'Copilot', users: 68, engagement: 60, category: 'Coding Tools' },
    { tool: 'Cursor', users: 52, engagement: 48, category: 'Coding Tools' },
    { tool: 'Windsurf', users: 45, engagement: 40, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 190 }, // 200 - 10 (noUse from generalToolsEvolution)
    { category: 'Coding Tools', value: 120 }, // 200 - 80 (noUse from codingToolsEvolution)
  ],
  usageLevelDistribution: [
    // Cada herramienta debe sumar exactamente 200 usuarios (total del equipo)
    { tool: 'ChatGPT', daily: 85, frequent: 28, low: 12, noUse: 75 }, // Total: 200
    { tool: 'Gemini', daily: 48, frequent: 22, low: 8, noUse: 122 }, // Total: 200
    { tool: 'Notebook', daily: 22, frequent: 14, low: 6, noUse: 158 }, // Total: 200
    { tool: 'Copilot', daily: 42, frequent: 18, low: 8, noUse: 132 }, // Total: 200
    { tool: 'Cursor', daily: 35, frequent: 13, low: 4, noUse: 148 }, // Total: 200
    { tool: 'Windsurf', daily: 28, frequent: 12, low: 5, noUse: 155 }, // Total: 200
  ],
  codingToolsEvolution: [
    // Últimos 30 días - 4 semanas
    { month: 'Sem 1 Feb', noUse: 85, low: 19, frequent: 48, daily: 48 },
    { month: 'Sem 2 Feb', noUse: 83, low: 19, frequent: 50, daily: 48 },
    { month: 'Sem 3 Feb', noUse: 82, low: 18, frequent: 52, daily: 48 },
    { month: 'Sem 4 Feb', noUse: 80, low: 17, frequent: 53, daily: 50 },
  ],
  generalToolsEvolution: [
    // Últimos 30 días - 4 semanas
    { month: 'Sem 1 Feb', noUse: 15, low: 23, frequent: 64, daily: 98 },
    { month: 'Sem 2 Feb', noUse: 13, low: 22, frequent: 64, daily: 101 },
    { month: 'Sem 3 Feb', noUse: 12, low: 21, frequent: 65, daily: 102 },
    { month: 'Sem 4 Feb', noUse: 10, low: 20, frequent: 65, daily: 105 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 125 },
    fastestGrowing: { tool: 'Gemini', users: 78, growth: 73.3 },
    avgSessionTime: { minutes: 42.3, change: 8.5 },
  },
};

// Data for Last 90 Days (Monthly breakdown)
const data90Days: DashboardData = {
  kpis: {
    totalActiveUsers: 199,
    adoptionRate: 99.5,
    activeTools: 6,
    engagementScore: 83.8,
    changes: {
      totalActiveUsers: 1.0,
      adoptionRate: 0.5,
      activeTools: 0,
      engagementScore: 4.5,
    },
  },
  executiveSummary: {
    teamSize: 200,
    dailyUsers: 162,
    dailyPercentage: 81.0,
    dailyChange: 6.6,
    frequentUsers: 32,
    frequentPercentage: 16.0,
    frequentChange: 0.0,
    lowUsers: 5,
    lowPercentage: 2.5,
    lowChange: -16.7,
    noUseUsers: 1,
    noUsePercentage: 0.5,
    noUseChange: -50.0,
    adoptionRate: 99.5,
    lastUpdated: 'Marzo 2026',
  },
  adoptionTrend: [
    { month: 'Dic 2025', ChatGPT: 95, Gemini: 52, Notebook: 30, Windsurf: 30, Cursor: 40, Copilot: 55 },
    { month: 'Ene 2026', ChatGPT: 110, Gemini: 65, Notebook: 36, Windsurf: 38, Cursor: 48, Copilot: 62 },
    { month: 'Feb 2026', ChatGPT: 125, Gemini: 78, Notebook: 42, Windsurf: 45, Cursor: 52, Copilot: 68 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 125, engagement: 113, category: 'General Tools' },
    { tool: 'Gemini', users: 78, engagement: 70, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 36, category: 'General Tools' },
    { tool: 'Copilot', users: 68, engagement: 60, category: 'Coding Tools' },
    { tool: 'Cursor', users: 52, engagement: 48, category: 'Coding Tools' },
    { tool: 'Windsurf', users: 45, engagement: 40, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 190 },
    { category: 'Coding Tools', value: 120 },
  ],
  usageLevelDistribution: [
    { tool: 'ChatGPT', daily: 85, frequent: 28, low: 12, noUse: 75 },
    { tool: 'Gemini', daily: 48, frequent: 22, low: 8, noUse: 122 },
    { tool: 'Notebook', daily: 22, frequent: 14, low: 6, noUse: 158 },
    { tool: 'Copilot', daily: 42, frequent: 18, low: 8, noUse: 132 },
    { tool: 'Cursor', daily: 35, frequent: 13, low: 4, noUse: 148 },
    { tool: 'Windsurf', daily: 28, frequent: 12, low: 5, noUse: 155 },
  ],
  codingToolsEvolution: [
    { month: 'Oct', noUse: 95, low: 17, frequent: 43, daily: 45 },
    { month: 'Nov', noUse: 92, low: 18, frequent: 44, daily: 46 },
    { month: 'Dec', noUse: 88, low: 19, frequent: 46, daily: 47 },
    { month: 'Jan', noUse: 85, low: 20, frequent: 48, daily: 47 },
    { month: 'Feb', noUse: 82, low: 21, frequent: 50, daily: 47 },
    { month: 'Mar', noUse: 80, low: 17, frequent: 53, daily: 50 },
  ],
  generalToolsEvolution: [
    { month: 'Oct', noUse: 25, low: 26, frequent: 64, daily: 85 },
    { month: 'Nov', noUse: 22, low: 25, frequent: 66, daily: 87 },
    { month: 'Dec', noUse: 18, low: 24, frequent: 68, daily: 90 },
    { month: 'Jan', noUse: 15, low: 23, frequent: 65, daily: 97 },
    { month: 'Feb', noUse: 12, low: 22, frequent: 64, daily: 102 },
    { month: 'Mar', noUse: 10, low: 20, frequent: 65, daily: 105 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 125 },
    fastestGrowing: { tool: 'Gemini', users: 78, growth: 50.0 },
    avgSessionTime: { minutes: 45.7, change: 10.8 },
  },
};

// Data for Last 6 Months
const data6Months: DashboardData = {
  kpis: {
    totalActiveUsers: 199,
    adoptionRate: 99.5,
    activeTools: 6,
    engagementScore: 84.0,
    changes: {
      totalActiveUsers: 12.4,
      adoptionRate: 6.2,
      activeTools: 100.0,
      engagementScore: 12.5,
    },
  },
  executiveSummary: {
    teamSize: 200,
    dailyUsers: 163,
    dailyPercentage: 81.5,
    dailyChange: 16.4,
    frequentUsers: 32,
    frequentPercentage: 16.0,
    frequentChange: 3.2,
    lowUsers: 4,
    lowPercentage: 2.0,
    lowChange: -33.3,
    noUseUsers: 1,
    noUsePercentage: 0.5,
    noUseChange: -75.0,
    adoptionRate: 99.5,
    lastUpdated: 'Marzo 2026',
  },
  adoptionTrend: [
    { month: 'Oct 2025', ChatGPT: 100, Gemini: 60, Notebook: 35, Windsurf: 38, Cursor: 48, Copilot: 62 },
    { month: 'Nov 2025', ChatGPT: 110, Gemini: 68, Notebook: 38, Windsurf: 42, Cursor: 50, Copilot: 65 },
    { month: 'Dic 2025', ChatGPT: 115, Gemini: 72, Notebook: 40, Windsurf: 43, Cursor: 51, Copilot: 66 },
    { month: 'Ene 2026', ChatGPT: 118, Gemini: 75, Notebook: 41, Windsurf: 44, Cursor: 51, Copilot: 67 },
    { month: 'Feb 2026', ChatGPT: 122, Gemini: 76, Notebook: 41, Windsurf: 44, Cursor: 52, Copilot: 68 },
    { month: 'Mar 2026', ChatGPT: 125, Gemini: 78, Notebook: 42, Windsurf: 45, Cursor: 52, Copilot: 68 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 125, engagement: 113, category: 'General Tools' },
    { tool: 'Gemini', users: 78, engagement: 70, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 36, category: 'General Tools' },
    { tool: 'Copilot', users: 68, engagement: 60, category: 'Coding Tools' },
    { tool: 'Cursor', users: 52, engagement: 48, category: 'Coding Tools' },
    { tool: 'Windsurf', users: 45, engagement: 40, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 190 },
    { category: 'Coding Tools', value: 120 },
  ],
  usageLevelDistribution: [
    { tool: 'ChatGPT', daily: 85, frequent: 28, low: 12, noUse: 75 },
    { tool: 'Gemini', daily: 48, frequent: 22, low: 8, noUse: 122 },
    { tool: 'Notebook', daily: 22, frequent: 14, low: 6, noUse: 158 },
    { tool: 'Copilot', daily: 42, frequent: 18, low: 8, noUse: 132 },
    { tool: 'Cursor', daily: 35, frequent: 13, low: 4, noUse: 148 },
    { tool: 'Windsurf', daily: 28, frequent: 12, low: 5, noUse: 155 },
  ],
  codingToolsEvolution: [
    // Últimos 6 meses
    { month: 'Oct 2025', noUse: 95, low: 17, frequent: 43, daily: 45 },
    { month: 'Nov 2025', noUse: 90, low: 18, frequent: 45, daily: 47 },
    { month: 'Dic 2025', noUse: 88, low: 19, frequent: 46, daily: 47 },
    { month: 'Ene 2026', noUse: 85, low: 20, frequent: 48, daily: 47 },
    { month: 'Feb 2026', noUse: 82, low: 21, frequent: 50, daily: 47 },
    { month: 'Mar 2026', noUse: 80, low: 17, frequent: 53, daily: 50 },
  ],
  generalToolsEvolution: [
    // Últimos 6 meses
    { month: 'Oct 2025', noUse: 25, low: 26, frequent: 64, daily: 85 },
    { month: 'Nov 2025', noUse: 20, low: 25, frequent: 66, daily: 89 },
    { month: 'Dic 2025', noUse: 18, low: 24, frequent: 68, daily: 90 },
    { month: 'Ene 2026', noUse: 15, low: 23, frequent: 65, daily: 97 },
    { month: 'Feb 2026', noUse: 12, low: 22, frequent: 64, daily: 102 },
    { month: 'Mar 2026', noUse: 10, low: 20, frequent: 65, daily: 105 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 125 },
    fastestGrowing: { tool: 'Windsurf', users: 45, growth: 18.4 },
    avgSessionTime: { minutes: 50.2, change: 48.5 },
  },
};

// Data for Last 12 Months
const data12Months: DashboardData = {
  kpis: {
    totalActiveUsers: 199,
    adoptionRate: 99.5,
    activeTools: 6,
    engagementScore: 84.2,
    changes: {
      totalActiveUsers: 24.5,
      adoptionRate: 12.3,
      activeTools: 200.0,
      engagementScore: 18.7,
    },
  },
  executiveSummary: {
    teamSize: 200,
    dailyUsers: 163,
    dailyPercentage: 81.5,
    dailyChange: 18.2,
    frequentUsers: 32,
    frequentPercentage: 16.0,
    frequentChange: 6.7,
    lowUsers: 4,
    lowPercentage: 2.0,
    lowChange: -20.0,
    noUseUsers: 1,
    noUsePercentage: 0.5,
    noUseChange: -66.7,
    adoptionRate: 99.5,
    lastUpdated: 'Marzo 2026',
  },
  adoptionTrend: [
    { month: 'Abr 2025', ChatGPT: 12, Gemini: 5, Notebook: 3, Windsurf: 0, Cursor: 8, Copilot: 15 },
    { month: 'May 2025', ChatGPT: 25, Gemini: 10, Notebook: 6, Windsurf: 5, Cursor: 15, Copilot: 22 },
    { month: 'Jun 2025', ChatGPT: 38, Gemini: 15, Notebook: 10, Windsurf: 10, Cursor: 22, Copilot: 30 },
    { month: 'Jul 2025', ChatGPT: 52, Gemini: 25, Notebook: 15, Windsurf: 15, Cursor: 28, Copilot: 38 },
    { month: 'Ago 2025', ChatGPT: 70, Gemini: 35, Notebook: 20, Windsurf: 22, Cursor: 35, Copilot: 48 },
    { month: 'Sep 2025', ChatGPT: 85, Gemini: 48, Notebook: 28, Windsurf: 30, Cursor: 42, Copilot: 55 },
    { month: 'Oct 2025', ChatGPT: 100, Gemini: 60, Notebook: 35, Windsurf: 38, Cursor: 48, Copilot: 62 },
    { month: 'Nov 2025', ChatGPT: 110, Gemini: 68, Notebook: 38, Windsurf: 42, Cursor: 50, Copilot: 65 },
    { month: 'Dic 2025', ChatGPT: 115, Gemini: 72, Notebook: 40, Windsurf: 43, Cursor: 51, Copilot: 66 },
    { month: 'Ene 2026', ChatGPT: 118, Gemini: 75, Notebook: 41, Windsurf: 44, Cursor: 51, Copilot: 67 },
    { month: 'Feb 2026', ChatGPT: 122, Gemini: 76, Notebook: 41, Windsurf: 44, Cursor: 52, Copilot: 68 },
    { month: 'Mar 2026', ChatGPT: 125, Gemini: 78, Notebook: 42, Windsurf: 45, Cursor: 52, Copilot: 68 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 125, engagement: 113, category: 'General Tools' },
    { tool: 'Gemini', users: 78, engagement: 70, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 36, category: 'General Tools' },
    { tool: 'Copilot', users: 68, engagement: 60, category: 'Coding Tools' },
    { tool: 'Cursor', users: 52, engagement: 48, category: 'Coding Tools' },
    { tool: 'Windsurf', users: 45, engagement: 40, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 190 },
    { category: 'Coding Tools', value: 120 },
  ],
  usageLevelDistribution: [
    { tool: 'ChatGPT', daily: 85, frequent: 28, low: 12, noUse: 75 },
    { tool: 'Gemini', daily: 48, frequent: 22, low: 8, noUse: 122 },
    { tool: 'Notebook', daily: 22, frequent: 14, low: 6, noUse: 158 },
    { tool: 'Copilot', daily: 42, frequent: 18, low: 8, noUse: 132 },
    { tool: 'Cursor', daily: 35, frequent: 13, low: 4, noUse: 148 },
    { tool: 'Windsurf', daily: 28, frequent: 12, low: 5, noUse: 155 },
  ],
  codingToolsEvolution: [
    // Últimos 12 meses
    { month: 'Abr 2025', noUse: 185, low: 8, frequent: 5, daily: 2 },
    { month: 'May 2025', noUse: 175, low: 10, frequent: 10, daily: 5 },
    { month: 'Jun 2025', noUse: 160, low: 12, frequent: 15, daily: 13 },
    { month: 'Jul 2025', noUse: 145, low: 14, frequent: 20, daily: 21 },
    { month: 'Ago 2025', noUse: 125, low: 16, frequent: 28, daily: 31 },
    { month: 'Sep 2025', noUse: 105, low: 17, frequent: 36, daily: 42 },
    { month: 'Oct 2025', noUse: 95, low: 17, frequent: 43, daily: 45 },
    { month: 'Nov 2025', noUse: 90, low: 18, frequent: 45, daily: 47 },
    { month: 'Dic 2025', noUse: 88, low: 19, frequent: 46, daily: 47 },
    { month: 'Ene 2026', noUse: 85, low: 20, frequent: 48, daily: 47 },
    { month: 'Feb 2026', noUse: 82, low: 21, frequent: 50, daily: 47 },
    { month: 'Mar 2026', noUse: 80, low: 17, frequent: 53, daily: 50 },
  ],
  generalToolsEvolution: [
    // Últimos 12 meses
    { month: 'Abr 2025', noUse: 185, low: 10, frequent: 4, daily: 1 },
    { month: 'May 2025', noUse: 165, low: 15, frequent: 12, daily: 8 },
    { month: 'Jun 2025', noUse: 140, low: 20, frequent: 22, daily: 18 },
    { month: 'Jul 2025', noUse: 110, low: 24, frequent: 35, daily: 31 },
    { month: 'Ago 2025', noUse: 80, low: 26, frequent: 48, daily: 46 },
    { month: 'Sep 2025', noUse: 50, low: 27, frequent: 58, daily: 65 },
    { month: 'Oct 2025', noUse: 25, low: 26, frequent: 64, daily: 85 },
    { month: 'Nov 2025', noUse: 20, low: 25, frequent: 66, daily: 89 },
    { month: 'Dic 2025', noUse: 18, low: 24, frequent: 68, daily: 90 },
    { month: 'Ene 2026', noUse: 15, low: 23, frequent: 65, daily: 97 },
    { month: 'Feb 2026', noUse: 12, low: 22, frequent: 64, daily: 102 },
    { month: 'Mar 2026', noUse: 10, low: 20, frequent: 65, daily: 105 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 125 },
    fastestGrowing: { tool: 'Windsurf', users: 45, growth: 800.0 },
    avgSessionTime: { minutes: 52.4, change: 124.0 },
  },
};

// Data for All Time (Since inception)
const dataAllTime: DashboardData = {
  kpis: {
    totalActiveUsers: 199,
    adoptionRate: 99.5,
    activeTools: 6,
    engagementScore: 85.3,
    changes: {
      totalActiveUsers: 98.0,
      adoptionRate: 49.5,
      activeTools: 500.0,
      engagementScore: 42.8,
    },
  },
  executiveSummary: {
    teamSize: 200,
    dailyUsers: 165,
    dailyPercentage: 82.5,
    dailyChange: 1550.0,
    frequentUsers: 30,
    frequentPercentage: 15.0,
    frequentChange: 200.0,
    lowUsers: 4,
    lowPercentage: 2.0,
    lowChange: -20.0,
    noUseUsers: 1,
    noUsePercentage: 0.5,
    noUseChange: -50.0,
    adoptionRate: 99.5,
    lastUpdated: 'Marzo 2026',
  },
  adoptionTrend: [
    { month: '2024 Q2', ChatGPT: 8, Gemini: 2, Notebook: 1, Windsurf: 0, Cursor: 5, Copilot: 10 },
    { month: '2024 Q3', ChatGPT: 38, Gemini: 15, Notebook: 10, Windsurf: 10, Cursor: 22, Copilot: 30 },
    { month: '2024 Q4', ChatGPT: 85, Gemini: 48, Notebook: 28, Windsurf: 30, Cursor: 42, Copilot: 55 },
    { month: '2025 Q1', ChatGPT: 125, Gemini: 78, Notebook: 42, Windsurf: 45, Cursor: 52, Copilot: 68 },
  ],
  toolComparison: [
    { tool: 'ChatGPT', users: 125, engagement: 113, category: 'General Tools' },
    { tool: 'Gemini', users: 78, engagement: 70, category: 'General Tools' },
    { tool: 'Notebook', users: 42, engagement: 36, category: 'General Tools' },
    { tool: 'Copilot', users: 68, engagement: 60, category: 'Coding Tools' },
    { tool: 'Cursor', users: 52, engagement: 48, category: 'Coding Tools' },
    { tool: 'Windsurf', users: 45, engagement: 40, category: 'Coding Tools' },
  ],
  categoryBreakdown: [
    { category: 'General Tools', value: 190 },
    { category: 'Coding Tools', value: 120 },
  ],
  usageLevelDistribution: [
    { tool: 'ChatGPT', daily: 85, frequent: 28, low: 12, noUse: 75 },
    { tool: 'Gemini', daily: 48, frequent: 22, low: 8, noUse: 122 },
    { tool: 'Notebook', daily: 22, frequent: 14, low: 6, noUse: 158 },
    { tool: 'Copilot', daily: 42, frequent: 18, low: 8, noUse: 132 },
    { tool: 'Cursor', daily: 35, frequent: 13, low: 4, noUse: 148 },
    { tool: 'Windsurf', daily: 28, frequent: 12, low: 5, noUse: 155 },
  ],
  codingToolsEvolution: [
    { month: '2024 Q2', noUse: 180, low: 8, frequent: 10, daily: 2 },
    { month: '2024 Q3', noUse: 140, low: 12, frequent: 25, daily: 23 },
    { month: '2024 Q4', noUse: 100, low: 16, frequent: 42, daily: 42 },
    { month: '2025 Q1', noUse: 80, low: 17, frequent: 53, daily: 50 },
    { month: '2025 Q2', noUse: 80, low: 17, frequent: 53, daily: 50 },
    { month: '2025 Q3', noUse: 80, low: 17, frequent: 53, daily: 50 },
  ],
  generalToolsEvolution: [
    { month: '2024 Q2', noUse: 150, low: 25, frequent: 20, daily: 5 },
    { month: '2024 Q3', noUse: 80, low: 28, frequent: 50, daily: 42 },
    { month: '2024 Q4', noUse: 32, low: 28, frequent: 62, daily: 78 },
    { month: '2025 Q1', noUse: 10, low: 20, frequent: 65, daily: 105 },
    { month: '2025 Q2', noUse: 10, low: 20, frequent: 65, daily: 105 },
    { month: '2025 Q3', noUse: 10, low: 20, frequent: 65, daily: 105 },
  ],
  topStats: {
    mostPopular: { tool: 'ChatGPT', users: 125 },
    fastestGrowing: { tool: 'Notebook', users: 42, growth: 4100.0 },
    avgSessionTime: { minutes: 52.4, change: 448.0 },
  },
};

export const dashboardDataByPeriod: Record<TimePeriod, DashboardData> = {
  '30days': data30Days,
  '90days': data90Days,
  '6months': data6Months,
};
