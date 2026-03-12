import { Search, Filter, Download, UserPlus, MoreVertical } from 'lucide-react';
import { Card } from '../components/ui/card';

const users = [
  {
    id: 1,
    name: 'María González',
    email: 'maria.gonzalez@empresa.com',
    department: 'Marketing',
    role: 'Usuario',
    aiTools: ['ChatGPT', 'MidJourney', 'Jasper'],
    lastActive: '2 horas',
    status: 'Activo',
    sessions: 245
  },
  {
    id: 2,
    name: 'Carlos Ramírez',
    email: 'carlos.ramirez@empresa.com',
    department: 'Desarrollo',
    role: 'Admin',
    aiTools: ['GitHub Copilot', 'ChatGPT', 'Tabnine'],
    lastActive: '1 hora',
    status: 'Activo',
    sessions: 398
  },
  {
    id: 3,
    name: 'Ana Martínez',
    email: 'ana.martinez@empresa.com',
    department: 'Diseño',
    role: 'Usuario',
    aiTools: ['MidJourney', 'DALL-E'],
    lastActive: '30 min',
    status: 'Activo',
    sessions: 187
  },
  {
    id: 4,
    name: 'Luis Hernández',
    email: 'luis.hernandez@empresa.com',
    department: 'Ventas',
    role: 'Usuario',
    aiTools: ['ChatGPT', 'Notion AI'],
    lastActive: '3 horas',
    status: 'Activo',
    sessions: 156
  },
  {
    id: 5,
    name: 'Sofia Torres',
    email: 'sofia.torres@empresa.com',
    department: 'Marketing',
    role: 'Usuario',
    aiTools: ['Copy.ai', 'ChatGPT', 'Jasper'],
    lastActive: '1 día',
    status: 'Inactivo',
    sessions: 89
  },
  {
    id: 6,
    name: 'Diego Ruiz',
    email: 'diego.ruiz@empresa.com',
    department: 'Desarrollo',
    role: 'Usuario',
    aiTools: ['GitHub Copilot', 'ChatGPT'],
    lastActive: '4 horas',
    status: 'Activo',
    sessions: 312
  },
  {
    id: 7,
    name: 'Laura Méndez',
    email: 'laura.mendez@empresa.com',
    department: 'Diseño',
    role: 'Líder',
    aiTools: ['MidJourney', 'DALL-E', 'ChatGPT'],
    lastActive: '15 min',
    status: 'Activo',
    sessions: 421
  },
  {
    id: 8,
    name: 'Roberto Díaz',
    email: 'roberto.diaz@empresa.com',
    department: 'Soporte',
    role: 'Usuario',
    aiTools: ['ChatGPT', 'Notion AI'],
    lastActive: '2 días',
    status: 'Inactivo',
    sessions: 67
  }
];

export function Usuarios() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Gestión de Usuarios</h2>
        <p className="text-gray-600">Administra usuarios y su acceso a herramientas de IA</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <p className="text-sm text-gray-600 mb-1">Total Usuarios</p>
          <p className="text-3xl font-semibold text-gray-900">1,248</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-gray-600 mb-1">Activos Hoy</p>
          <p className="text-3xl font-semibold text-green-600">892</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-gray-600 mb-1">Nuevos (30d)</p>
          <p className="text-3xl font-semibold text-blue-600">156</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-gray-600 mb-1">Promedio Sesiones</p>
          <p className="text-3xl font-semibold text-purple-600">234</p>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nombre, email o departamento..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="w-4 h-4" />
          <span>Filtros</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <Download className="w-4 h-4" />
          <span>Exportar</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
          <UserPlus className="w-4 h-4" />
          <span>Añadir Usuario</span>
        </button>
      </div>

      {/* Users Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Usuario</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Departamento</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Rol</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Herramientas IA</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Sesiones</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Última Actividad</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Estado</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-700"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{user.department}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      user.role === 'Admin' ? 'bg-red-100 text-red-700' :
                      user.role === 'Líder' ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-wrap gap-1">
                      {user.aiTools.slice(0, 2).map((tool, idx) => (
                        <span key={idx} className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded">
                          {tool}
                        </span>
                      ))}
                      {user.aiTools.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{user.aiTools.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{user.sessions}</td>
                  <td className="py-4 px-6 text-gray-700 text-sm">{user.lastActive}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      user.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                      <MoreVertical className="w-4 h-4 text-gray-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
