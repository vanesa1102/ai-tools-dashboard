import { FileText, Download, Calendar, Filter, Share2, Clock } from 'lucide-react';
import { Card } from '../components/ui/card';

const savedReports = [
  {
    id: 1,
    name: 'Reporte Mensual - Febrero 2026',
    type: 'Mensual',
    date: '28 Feb 2026',
    size: '2.4 MB',
    status: 'Completado'
  },
  {
    id: 2,
    name: 'Análisis de Adopción Q1 2026',
    type: 'Trimestral',
    date: '15 Feb 2026',
    size: '3.8 MB',
    status: 'Completado'
  },
  {
    id: 3,
    name: 'Uso por Departamento - Enero',
    type: 'Personalizado',
    date: '31 Ene 2026',
    size: '1.9 MB',
    status: 'Completado'
  },
  {
    id: 4,
    name: 'ROI de Herramientas IA',
    type: 'Anual',
    date: '10 Ene 2026',
    size: '4.2 MB',
    status: 'Completado'
  }
];

const reportTemplates = [
  {
    name: 'Reporte de Adopción',
    description: 'Métricas de adopción de herramientas IA',
    icon: '📊',
    metrics: ['Usuarios activos', 'Tasa de adopción', 'Crecimiento']
  },
  {
    name: 'Análisis de Uso',
    description: 'Patrones de uso y engagement',
    icon: '📈',
    metrics: ['Tiempo de sesión', 'Frecuencia', 'Retención']
  },
  {
    name: 'Reporte Financiero',
    description: 'Costos, ROI y ahorro generado',
    icon: '💰',
    metrics: ['Costos', 'ROI', 'Ahorro estimado']
  },
  {
    name: 'Comparativa de Herramientas',
    description: 'Comparación entre diferentes IA',
    icon: '⚖️',
    metrics: ['Popularidad', 'Eficiencia', 'Satisfacción']
  }
];

export function Reportes() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Reportes</h2>
        <p className="text-gray-600">Genera y descarga reportes personalizados de análisis</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <button className="flex items-center gap-3 p-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
          <FileText className="w-5 h-5" />
          <span className="font-medium">Nuevo Reporte</span>
        </button>
        <button className="flex items-center gap-3 p-4 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
          <Calendar className="w-5 h-5" />
          <span className="font-medium">Programar Reporte</span>
        </button>
        <button className="flex items-center gap-3 p-4 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filtros Avanzados</span>
        </button>
        <button className="flex items-center gap-3 p-4 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
          <Share2 className="w-5 h-5" />
          <span className="font-medium">Compartir</span>
        </button>
      </div>

      {/* Report Templates */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Plantillas de Reporte</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reportTemplates.map((template, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="text-4xl mb-3">{template.icon}</div>
              <h4 className="font-semibold text-gray-900 mb-2">{template.name}</h4>
              <p className="text-sm text-gray-600 mb-4">{template.description}</p>
              <div className="space-y-1">
                {template.metrics.map((metric, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-sm font-medium">
                Usar Plantilla
              </button>
            </Card>
          ))}
        </div>
      </div>

      {/* Saved Reports */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Reportes Guardados</h3>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Buscar reportes..."
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Nombre del Reporte</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Tipo</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Fecha</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Tamaño</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Estado</th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {savedReports.map((report) => (
                  <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-100 rounded">
                          <FileText className="w-4 h-4 text-purple-600" />
                        </div>
                        <span className="font-medium text-gray-900">{report.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                        {report.type}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-700 text-sm flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {report.date}
                    </td>
                    <td className="py-4 px-6 text-gray-700 text-sm">{report.size}</td>
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        {report.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <button className="flex items-center gap-2 px-3 py-1.5 text-purple-600 hover:bg-purple-50 rounded transition-colors text-sm font-medium">
                        <Download className="w-4 h-4" />
                        Descargar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
