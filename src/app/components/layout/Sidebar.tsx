import { LayoutDashboard, Bot, BarChart3, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from '../../../contexts/LanguageContext';

// Helper to get nested value from object using dot notation
function getNestedValue(obj: any, path: string): string {
  const keys = path.split('.');
  let result = obj;
  for (const key of keys) {
    if (result && typeof result === 'object' && key in result) {
      result = result[key];
    } else {
      return path;
    }
  }
  return typeof result === 'string' ? result : path;
}

const menuItems = [
  { path: '/', label: 'sidebar.dashboard', icon: LayoutDashboard },
  { path: '/herramientas', label: 'sidebar.tools', icon: Bot },
  { path: '/analisis', label: 'sidebar.analysis', icon: BarChart3 },
  { path: '/configuracion', label: 'sidebar.settings', icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const { t } = useTranslation();
  
  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed left-0 top-[96px] h-[calc(100vh-112px)] w-64 bg-white border-r border-gray-200 
          overflow-y-auto z-50 transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => onClose()}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                  ${active 
                    ? 'bg-[#3483FA] text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{getNestedValue(t, item.label)}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-medium">
              AD
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900 text-sm">{t.sidebar.admin}</p>
              <p className="text-xs text-gray-500">{t.sidebar.adminEmail}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
