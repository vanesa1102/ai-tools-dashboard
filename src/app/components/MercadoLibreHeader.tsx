import { Search, ShoppingCart, Bell, MapPin, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router';

export function MercadoLibreHeader() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-[#FFF159] shadow-sm">

      {/* Main Header */}
      <div className="bg-[#FFF159]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="bg-[#3483FA] text-white px-3 py-2 rounded font-bold text-lg">
                  AI
                </div>
                <span className="hidden sm:block font-medium text-gray-800">Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-6 overflow-x-auto py-3 text-sm">
            <Link 
              to="/" 
              className={`whitespace-nowrap font-medium ${isActive('/') && location.pathname === '/' ? 'text-[#3483FA]' : 'text-gray-700 hover:text-[#3483FA]'}`}
            >
              Dashboard
            </Link>
            <Link 
              to="/herramientas" 
              className={`whitespace-nowrap ${isActive('/herramientas') ? 'text-[#3483FA] font-medium' : 'text-gray-700 hover:text-[#3483FA]'}`}
            >
              Herramientas IA
            </Link>
            <Link 
              to="/analisis" 
              className={`whitespace-nowrap ${isActive('/analisis') ? 'text-[#3483FA] font-medium' : 'text-gray-700 hover:text-[#3483FA]'}`}
            >
              Análisis
            </Link>
            <Link 
              to="/reportes" 
              className={`whitespace-nowrap ${isActive('/reportes') ? 'text-[#3483FA] font-medium' : 'text-gray-700 hover:text-[#3483FA]'}`}
            >
              Reportes
            </Link>
            <Link 
              to="/usuarios" 
              className={`whitespace-nowrap ${isActive('/usuarios') ? 'text-[#3483FA] font-medium' : 'text-gray-700 hover:text-[#3483FA]'}`}
            >
              Usuarios
            </Link>
            <Link 
              to="/configuracion" 
              className={`whitespace-nowrap ${isActive('/configuracion') ? 'text-[#3483FA] font-medium' : 'text-gray-700 hover:text-[#3483FA]'}`}
            >
              Configuración
            </Link>
            <div className="ml-auto hidden md:flex items-center gap-2">
              <select className="px-3 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#3483FA] bg-white">
                <option>Últimos 30 días</option>
                <option>Últimos 90 días</option>
                <option>Últimos 12 meses</option>
                <option>Todo el tiempo</option>
              </select>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}