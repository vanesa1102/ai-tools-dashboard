import { useState, useEffect } from 'react';
import { ResumenSkeleton } from '../components/layout/ResumenSkeleton';
import { ErrorState } from '../components/layout/ErrorState';
import { EmptyState } from '../components/layout/EmptyState';
import { ExecutiveSummary } from '../components/executive/ExecutiveSummary';
import { Card } from '../components/ui/card';
import { AdoptionService } from '../../services/adoptionService';
import type { DashboardData } from '../../types';
import { Bot, Code, MessageSquare, Sparkles, Users, Zap } from 'lucide-react';
import { useTranslation } from '../../contexts/LanguageContext';

export function Resumen() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { t } = useTranslation();

  // Tool definitions with icons and colors
  const toolsConfig = [
    {
      name: 'Windsurf',
      category: 'Coding Tools',
      icon: Zap,
      description: 'AI-powered code editor with intelligent suggestions',
      color: 'bg-cyan-500',
      lightColor: 'bg-cyan-100',
      textColor: 'text-cyan-600',
    },
    {
      name: 'Cursor',
      category: 'Coding Tools',
      icon: Code,
      description: 'AI-first code editor for faster development',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      name: 'Copilot',
      category: 'Coding Tools',
      icon: Code,
      description: 'GitHub AI pair programmer',
      color: 'bg-indigo-500',
      lightColor: 'bg-indigo-100',
      textColor: 'text-indigo-600',
    },
    {
      name: 'ChatGPT',
      category: 'General Tools',
      icon: MessageSquare,
      description: 'Conversational AI assistant for multiple tasks',
      color: 'bg-green-500',
      lightColor: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      name: 'Gemini',
      category: 'General Tools',
      icon: Sparkles,
      description: 'Google AI for research and content creation',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-100',
      textColor: 'text-purple-600',
    },
    {
      name: 'Notebook',
      category: 'General Tools',
      icon: Bot,
      description: 'AI-powered note-taking and organization',
      color: 'bg-orange-500',
      lightColor: 'bg-orange-100',
      textColor: 'text-orange-600',
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Always fetch 30 days data for executive summary
        const result = await AdoptionService.getDashboardData('30days');
        setData(result);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const refetch = async () => {
    try {
      setLoading(true);
      const result = await AdoptionService.getDashboardData('30days');
      setData(result);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ResumenSkeleton />;
  }

  if (error) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  if (!data) {
    return <EmptyState />;
  }

  // Merge tool data with configuration
  const toolsWithData = data.usageLevelDistribution.map((toolData) => {
    const config = toolsConfig.find((c) => c.name === toolData.tool);
    const comparison = data.toolComparison.find((t) => t.tool === toolData.tool);
    
    return {
      ...toolData,
      ...config,
      totalUsers: comparison?.users || 0,
      growth: 0, // We'll calculate this from trend data if needed
    };
  });

  const codingTools = toolsWithData.filter((tool) => tool.category === 'Coding Tools');
  const generalTools = toolsWithData.filter((tool) => tool.category === 'General Tools');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.summary.title}</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {t.summary.subtitle}
        </p>
      </div>

      {/* Executive Summary */}
      <ExecutiveSummary {...data.executiveSummary} />

      {/* Coding Tools Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t.summary.codingTools}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codingTools.map((tool) => (
            <Card
              key={tool.tool}
              className="p-6 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${tool.lightColor} dark:opacity-20`}>
                  {tool.icon && <tool.icon className={`w-6 h-6 ${tool.textColor}`} />}
                </div>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-medium rounded-full">
                  {t.summary.active}
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-lg">
                {tool.tool}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{tool.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t.summary.dailyUsers}:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.daily}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t.summary.frequentUsers}:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.frequent}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t.summary.lowUsage}:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.low}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-1 text-sm">
                  <Users className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {tool.totalUsers}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* General Tools Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t.summary.generalTools}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {generalTools.map((tool) => (
            <Card
              key={tool.tool}
              className="p-6 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${tool.lightColor} dark:opacity-20`}>
                  {tool.icon && <tool.icon className={`w-6 h-6 ${tool.textColor}`} />}
                </div>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-medium rounded-full">
                  {t.summary.active}
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-lg">
                {tool.tool}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{tool.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t.summary.dailyUsers}:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.daily}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t.summary.frequentUsers}:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.frequent}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t.summary.lowUsage}:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.low}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-1 text-sm">
                  <Users className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {tool.totalUsers}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
