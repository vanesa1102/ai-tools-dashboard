import { Link } from 'react-router';
import { Menu } from 'lucide-react';
import logo from '../../../assets/logo_large_plus@2x.webp';

interface MercadoLibreHeaderProps {
  onMenuClick?: () => void;
}

export function MercadoLibreHeader({ onMenuClick }: MercadoLibreHeaderProps) {
  return (
    <header className="bg-[#FFF159] shadow-sm fixed top-0 left-0 right-0 z-50 p-4">
      <div className="bg-[#FFF159] h-full">
        <div className="px-4 sm:px-6 lg:px-8 py-3 h-full flex flex-col justify-center">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg hover:bg-yellow-200 transition-colors"
              aria-label="Abrir menú"
            >
              <Menu className="w-6 h-6 text-gray-800" />
            </button>

            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <img 
                  src={logo} 
                  alt="AI Analytics Logo" 
                  className="h-10 w-auto"
                />
              </Link>
            </div>

            {/* Spacer for mobile */}
            <div className="w-10 lg:hidden" />
          </div>
        </div>
      </div>
    </header>
  );
}