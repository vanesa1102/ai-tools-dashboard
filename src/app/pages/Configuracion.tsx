import { Bell, Shield, Users, Palette, Database, Zap, ChevronRight } from 'lucide-react';
import { Card } from '../components/ui/card';

const settingsSections = [
  {
    icon: Users,
    title: 'Gestión de Accesos',
    description: 'Controla permisos y roles de usuarios',
    color: 'bg-purple-100',
    iconColor: 'text-purple-600',
    settings: [
      { name: 'Aprobación de nuevos usuarios', enabled: true },
      { name: 'Autenticación de dos factores', enabled: true },
      { name: 'Single Sign-On (SSO)', enabled: false }
    ]
  },
  {
    icon: Bell,
    title: 'Notificaciones',
    description: 'Configura alertas y notificaciones',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600',
    settings: [
      { name: 'Alertas de uso excesivo', enabled: true },
      { name: 'Reportes semanales por email', enabled: true },
      { name: 'Notificaciones push', enabled: false }
    ]
  },
  {
    icon: Shield,
    title: 'Seguridad y Privacidad',
    description: 'Políticas de seguridad y datos',
    color: 'bg-red-100',
    iconColor: 'text-red-600',
    settings: [
      { name: 'Encriptación de datos', enabled: true },
      { name: 'Auditoría de accesos', enabled: true },
      { name: 'Retención de logs (90 días)', enabled: true }
    ]
  },
  {
    icon: Zap,
    title: 'Integraciones',
    description: 'Conecta con otras plataformas',
    color: 'bg-green-100',
    iconColor: 'text-green-600',
    settings: [
      { name: 'Slack integration', enabled: true },
      { name: 'Microsoft Teams', enabled: false },
      { name: 'Google Workspace', enabled: true }
    ]
  },
  {
    icon: Database,
    title: 'Datos y Almacenamiento',
    description: 'Gestión de datos y backups',
    color: 'bg-orange-100',
    iconColor: 'text-orange-600',
    settings: [
      { name: 'Backup automático diario', enabled: true },
      { name: 'Exportación de datos', enabled: true },
      { name: 'Retención de históricos', enabled: true }
    ]
  },
  {
    icon: Palette,
    title: 'Personalización',
    description: 'Apariencia y preferencias',
    color: 'bg-pink-100',
    iconColor: 'text-pink-600',
    settings: [
      { name: 'Tema oscuro', enabled: false },
      { name: 'Dashboard personalizado', enabled: true },
      { name: 'Idioma: Español', enabled: true }
    ]
  }
];

const integrations = [
  { name: 'ChatGPT', status: 'Conectado', icon: '🤖', users: 8500 },
  { name: 'MidJourney', status: 'Conectado', icon: '🎨', users: 5600 },
  { name: 'GitHub Copilot', status: 'Conectado', icon: '💻', users: 4800 },
  { name: 'Notion AI', status: 'Conectado', icon: '📝', users: 4400 },
  { name: 'Jasper', status: 'Pendiente', icon: '✨', users: 0 },
  { name: 'DALL-E', status: 'Conectado', icon: '🖼️', users: 3400 }
];

export function Configuracion() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Configuración</h2>
        <p className="text-gray-600">Administra la configuración general de la plataforma</p>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {settingsSections.map((section, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${section.color}`}>
                <section.icon className={`w-6 h-6 ${section.iconColor}`} />
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{section.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{section.description}</p>
            <div className="space-y-2">
              {section.settings.map((setting, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">{setting.name}</span>
                  <div className={`w-8 h-4 rounded-full transition-colors ${
                    setting.enabled ? 'bg-green-500' : 'bg-gray-300'
                  }`}>
                    <div className={`w-3 h-3 bg-white rounded-full transition-transform transform ${
                      setting.enabled ? 'translate-x-4' : 'translate-x-0.5'
                    } mt-0.5`}></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* API Keys Section */}
      <Card className="p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Claves API</h3>
        <p className="text-sm text-gray-600 mb-6">Gestiona las claves de acceso a la API</p>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Clave de Producción</p>
              <p className="text-sm text-gray-500 font-mono">sk-prod-••••••••••••••••</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-white">
                Copiar
              </button>
              <button className="px-4 py-2 text-sm text-red-600 border border-red-300 rounded-lg hover:bg-red-50">
                Revocar
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Clave de Desarrollo</p>
              <p className="text-sm text-gray-500 font-mono">sk-dev-••••••••••••••••</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-white">
                Copiar
              </button>
              <button className="px-4 py-2 text-sm text-red-600 border border-red-300 rounded-lg hover:bg-red-50">
                Revocar
              </button>
            </div>
          </div>
          <button className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-500 hover:text-purple-600 transition-colors">
            + Generar Nueva Clave API
          </button>
        </div>
      </Card>

      {/* Integrations Status */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado de Integraciones</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {integrations.map((integration, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{integration.icon}</span>
                <div>
                  <p className="font-medium text-gray-900">{integration.name}</p>
                  <p className="text-xs text-gray-500">{integration.users > 0 ? `${integration.users.toLocaleString()} usuarios` : 'No configurado'}</p>
                </div>
              </div>
              <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                integration.status === 'Conectado' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {integration.status}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
