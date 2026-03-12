import { Outlet } from 'react-router';
import { MercadoLibreHeader } from './components/MercadoLibreHeader';

export function Root() {
  return (
    <div className="min-h-screen bg-gray-50">
      <MercadoLibreHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
