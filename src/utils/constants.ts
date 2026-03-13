/**
 * Application constants
 */

export const CHART_COLORS = {
  primary: '#8b5cf6',
  secondary: '#3b82f6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#06b6d4',
} as const;

export const USAGE_LEVELS = {
  NO_USE: 'No Use',
  LOW: 'Low',
  FREQUENT: 'Frequent',
  DAILY: 'Daily',
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export const API_CONFIG = {
  baseURL: process.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000,
  retryAttempts: 3,
} as const;
