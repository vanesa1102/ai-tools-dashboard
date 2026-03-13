import { useRouteError, useNavigate } from 'react-router';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import { Card } from '../ui/card';
import { ApiError } from '../../../services/httpClient';

export function LoaderError() {
  const error = useRouteError() as ApiError | Error;
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate(0);
  };

  const handleGoHome = () => {
    navigate('/');
  };

  // Mensajes amigables según el tipo de error
  const getErrorMessage = () => {
    if (error instanceof ApiError) {
      if (error.status === 503 || error.code === 'MAX_RETRIES_EXCEEDED') {
        return {
          title: 'No pudimos conectar con el servidor',
          description: 'Estamos teniendo problemas para cargar la información. Por favor, intenta nuevamente en unos momentos.',
          showTechnical: true,
        };
      }
      if (error.status === 408 || error.code === 'TIMEOUT') {
        return {
          title: 'La solicitud tardó demasiado',
          description: 'El servidor está tardando más de lo esperado. Por favor, verifica tu conexión e intenta nuevamente.',
          showTechnical: false,
        };
      }
      if (error.status === 404) {
        return {
          title: 'Información no disponible',
          description: 'No pudimos encontrar los datos solicitados. Por favor, contacta al equipo de soporte.',
          showTechnical: false,
        };
      }
      if (error.status >= 500) {
        return {
          title: 'Error en el servidor',
          description: 'Estamos experimentando problemas técnicos. Nuestro equipo ya fue notificado y está trabajando en una solución.',
          showTechnical: true,
        };
      }
    }

    return {
      title: 'Algo salió mal',
      description: 'Ocurrió un error inesperado al cargar la información. Por favor, intenta nuevamente.',
      showTechnical: true,
    };
  };

  const errorInfo = getErrorMessage();

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
            <AlertCircle className="w-12 h-12 text-red-600 dark:text-red-400" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {errorInfo.title}
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {errorInfo.description}
        </p>

        {errorInfo.showTechnical && (
          <details className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-6 text-left">
            <summary className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
              Detalles técnicos
            </summary>
            <p className="text-xs font-mono text-gray-600 dark:text-gray-400 mt-2">
              {error?.message || 'Error desconocido'}
            </p>
          </details>
        )}

        <div className="space-y-3">
          <button
            onClick={handleRetry}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
          >
            <RefreshCw className="w-5 h-5" />
            Intentar nuevamente
          </button>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Si el problema persiste, contacta al equipo de soporte.
          </p>
        </div>
      </Card>
    </div>
  );
}
