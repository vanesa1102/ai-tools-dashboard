import { Bot, Palette, Code, FileText, MessageSquare, Sparkles, TrendingUp, Users } from 'lucide-react';
import { Card } from '../components/ui/card';

const tools = [
  {
    id: 1,
    name: 'ChatGPT',
    category: 'Conversación',
    icon: MessageSquare,
    users: 8500,
    growth: 12.5,
    status: 'Activo',
    description: 'Asistente conversacional de IA para múltiples tareas',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-100',
    textColor: 'text-purple-600'
  },
  {
    id: 2,
    name: 'MidJourney',
    category: 'Diseño',
    icon: Palette,
    users: 5600,
    growth: 42.3,
    status: 'Activo',
    description: 'Generación de imágenes con IA',
    color: 'bg-pink-500',
    lightColor: 'bg-pink-100',
    textColor: 'text-pink-600'
  },
  {
    id: 3,
    name: 'GitHub Copilot',
    category: 'Código',
    icon: Code,
    users: 4800,
    growth: 28.7,
    status: 'Activo',
    description: 'Asistente de programación con IA',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-100',
    textColor: 'text-blue-600'
  },
  {
    id: 4,
    name: 'Notion AI',
    category: 'Productividad',
    icon: FileText,
    users: 4400,
    growth: 18.2,
    status: 'Activo',
    description: 'Asistente de escritura y organización',
    color: 'bg-gray-500',
    lightColor: 'bg-gray-100',
    textColor: 'text-gray-600'
  },
  {
    id: 5,
    name: 'Jasper',
    category: 'Contenido',
    icon: Sparkles,
    users: 3200,
    growth: 15.4,
    status: 'Activo',
    description: 'Creación de contenido con IA',
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-100',
    textColor: 'text-indigo-600'
  },
  {
    id: 6,
    name: 'Copy.ai',
    category: 'Contenido',
    icon: Bot,
    users: 2800,
    growth: 22.1,
    status: 'Activo',
    description: 'Generador de copys con IA',
    color: 'bg-green-500',
    lightColor: 'bg-green-100',
    textColor: 'text-green-600'
  },
  {
    id: 7,
    name: 'DALL-E',
    category: 'Diseño',
    icon: Palette,
    users: 3400,
    growth: 31.5,
    status: 'Activo',
    description: 'Generación de imágenes desde texto',
    color: 'bg-orange-500',
    lightColor: 'bg-orange-100',
    textColor: 'text-orange-600'
  },
  {
    id: 8,
    name: 'Tabnine',
    category: 'Código',
    icon: Code,
    users: 2100,
    growth: 8.3,
    status: 'Activo',
    description: 'Autocompletado de código inteligente',
    color: 'bg-teal-500',
    lightColor: 'bg-teal-100',
    textColor: 'text-teal-600'
  }
];

export function HerramientasIA() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Herramientas de IA</h2>
        <p className="text-gray-600">Gestiona y monitorea todas las herramientas de IA disponibles</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Buscar herramientas..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
          <option>Todas las categorías</option>
          <option>Conversación</option>
          <option>Diseño</option>
          <option>Código</option>
          <option>Productividad</option>
          <option>Contenido</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
          <option>Ordenar por: Más usados</option>
          <option>Mayor crecimiento</option>
          <option>Nombre A-Z</option>
        </select>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {tools.map((tool) => (
          <Card key={tool.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${tool.lightColor}`}>
                <tool.icon className={`w-6 h-6 ${tool.textColor}`} />
              </div>
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                {tool.status}
              </span>
            </div>

            <h3 className="font-semibold text-gray-900 mb-1">{tool.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{tool.description}</p>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                {tool.category}
              </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-1 text-sm">
                <Users className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700 font-medium">{tool.users.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-green-600 font-medium">+{tool.growth}%</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
