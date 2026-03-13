import { Bot, Code, MessageSquare, Sparkles, TrendingUp, Users, Zap } from 'lucide-react';
import { Card } from '../components/ui/card';
import { useTranslation } from '../../contexts/LanguageContext';

const tools = [
  // Coding Tools
  {
    id: 1,
    name: 'Windsurf',
    category: 'Coding Tools',
    icon: Zap,
    users: 45,
    growth: 35.2,
    status: 'active',
    description: 'AI-powered code editor with intelligent suggestions',
    color: 'bg-cyan-500',
    lightColor: 'bg-cyan-100',
    textColor: 'text-cyan-600',
    dailyUsers: 28,
    frequentUsers: 12,
    lowUsers: 5
  },
  {
    id: 2,
    name: 'Cursor',
    category: 'Coding Tools',
    icon: Code,
    users: 52,
    growth: 42.8,
    status: 'active',
    description: 'AI-first code editor for faster development',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-100',
    textColor: 'text-blue-600',
    dailyUsers: 35,
    frequentUsers: 13,
    lowUsers: 4
  },
  {
    id: 3,
    name: 'Copilot',
    category: 'Coding Tools',
    icon: Code,
    users: 68,
    growth: 28.5,
    status: 'active',
    description: 'GitHub AI pair programmer',
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-100',
    textColor: 'text-indigo-600',
    dailyUsers: 42,
    frequentUsers: 18,
    lowUsers: 8
  },
  // General Tools
  {
    id: 4,
    name: 'ChatGPT',
    category: 'General Tools',
    icon: MessageSquare,
    users: 125,
    growth: 45.3,
    status: 'active',
    description: 'Conversational AI assistant for multiple tasks',
    color: 'bg-green-500',
    lightColor: 'bg-green-100',
    textColor: 'text-green-600',
    dailyUsers: 85,
    frequentUsers: 28,
    lowUsers: 12
  },
  {
    id: 5,
    name: 'Gemini',
    category: 'General Tools',
    icon: Sparkles,
    users: 78,
    growth: 52.1,
    status: 'active',
    description: 'Google AI for research and content creation',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-100',
    textColor: 'text-purple-600',
    dailyUsers: 48,
    frequentUsers: 22,
    lowUsers: 8
  },
  {
    id: 6,
    name: 'Notebook',
    category: 'General Tools',
    icon: Bot,
    users: 42,
    growth: 18.7,
    status: 'active',
    description: 'AI-powered note-taking and organization',
    color: 'bg-orange-500',
    lightColor: 'bg-orange-100',
    textColor: 'text-orange-600',
    dailyUsers: 22,
    frequentUsers: 14,
    lowUsers: 6
  }
];

export function HerramientasIA() {
  const { t } = useTranslation();

  const codingTools = tools.filter(tool => tool.category === 'Coding Tools');
  const generalTools = tools.filter(tool => tool.category === 'General Tools');

  const totalUsers = tools.reduce((sum, tool) => sum + tool.users, 0);
  const avgGrowth = (tools.reduce((sum, tool) => sum + tool.growth, 0) / tools.length).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t.sidebar.tools}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Gestiona y monitorea todas las herramientas de IA disponibles
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total de Herramientas</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{tools.length}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Bot className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Usuarios Totales</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalUsers}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <Users className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Crecimiento Promedio</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">+{avgGrowth}%</p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <TrendingUp className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Coding Tools Section */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Coding Tools
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codingTools.map((tool) => (
            <Card key={tool.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${tool.lightColor} dark:opacity-20`}>
                  <tool.icon className={`w-6 h-6 ${tool.textColor}`} />
                </div>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-medium rounded-full">
                  Activo
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-lg">{tool.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{tool.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Daily Users:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.dailyUsers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Frequent Users:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.frequentUsers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Low Usage:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.lowUsers}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-1 text-sm">
                  <Users className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{tool.users}</span>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <span className="text-green-600 dark:text-green-400 font-medium">+{tool.growth}%</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* General Tools Section */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          General Tools
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {generalTools.map((tool) => (
            <Card key={tool.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${tool.lightColor} dark:opacity-20`}>
                  <tool.icon className={`w-6 h-6 ${tool.textColor}`} />
                </div>
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-medium rounded-full">
                  Activo
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-lg">{tool.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{tool.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Daily Users:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.dailyUsers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Frequent Users:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.frequentUsers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Low Usage:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{tool.lowUsers}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-1 text-sm">
                  <Users className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{tool.users}</span>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <span className="text-green-600 dark:text-green-400 font-medium">+{tool.growth}%</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
