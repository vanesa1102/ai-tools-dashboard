import { useState } from 'react';
import { Outlet } from 'react-router';
import { MercadoLibreHeader } from './components/layout/MercadoLibreHeader';
import { Sidebar } from './components/layout/Sidebar';
import { LanguageProvider } from '../contexts/LanguageContext';
import { ThemeProvider } from '../contexts/ThemeContext';

export function Root() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="py-8 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
          <MercadoLibreHeader 
            onMenuClick={() => setSidebarOpen(true)}
          />
          <Sidebar 
            isOpen={sidebarOpen} 
            onClose={() => setSidebarOpen(false)} 
          />
          <main className="lg:ml-64 pt-[112px] px-4 sm:px-6 lg:px-8 py-8">
            <Outlet />
          </main>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
