/**
 * HTTP Client con mejores prácticas
 * - Retry logic (reintentos automáticos)
 * - Timeout handling (manejo de timeouts)
 * - Error transformation (errores tipados)
 * - Configuración flexible
 */

// Configuración por defecto
const DEFAULT_TIMEOUT = 10000; // 10 segundos
const DEFAULT_RETRIES = 3;
const DEFAULT_RETRY_DELAY = 1000; // 1 segundo

export interface RequestConfig {
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  headers?: Record<string, string>;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public code?: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

class HttpClient {
  private baseURL: string;
  private defaultConfig: RequestConfig;

  constructor(baseURL: string, config: RequestConfig = {}) {
    this.baseURL = baseURL;
    this.defaultConfig = {
      timeout: DEFAULT_TIMEOUT,
      retries: DEFAULT_RETRIES,
      retryDelay: DEFAULT_RETRY_DELAY,
      ...config,
    };
  }

  /**
   * Utilidad para esperar (delay)
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Verifica si un error es reintentable
   * - Errores 5xx (server errors)
   * - 408 (Request Timeout)
   * - 429 (Too Many Requests)
   */
  private isRetryableError(status: number): boolean {
    return status >= 500 || status === 408 || status === 429;
  }

  /**
   * Fetch con timeout
   */
  private async fetchWithTimeout(
    url: string,
    options: RequestInit,
    timeout: number
  ): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new ApiError(408, 'Request timeout', 'TIMEOUT');
      }
      throw error;
    }
  }

  /**
   * Realiza una petición HTTP con retry logic
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    config: RequestConfig = {}
  ): Promise<T> {
    const mergedConfig = { ...this.defaultConfig, ...config };
    const url = `${this.baseURL}${endpoint}`;
    
    let lastError: Error | null = null;
    const maxRetries = mergedConfig.retries || 0;

    // Intentar la petición con reintentos
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        // Headers por defecto
        const headers = {
          'Content-Type': 'application/json',
          ...mergedConfig.headers,
          ...options.headers,
        };

        const response = await this.fetchWithTimeout(
          url,
          { ...options, headers },
          mergedConfig.timeout || DEFAULT_TIMEOUT
        );

        // Manejar errores HTTP
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          const error = new ApiError(
            response.status,
            errorData.message || `HTTP ${response.status}: ${response.statusText}`,
            errorData.code,
            errorData
          );

          // Reintentar en errores reintentables
          if (this.isRetryableError(response.status) && attempt < maxRetries) {
            console.warn(`Request failed (attempt ${attempt + 1}/${maxRetries + 1}), retrying...`);
            await this.sleep(mergedConfig.retryDelay || DEFAULT_RETRY_DELAY);
            continue;
          }

          throw error;
        }

        // Parsear respuesta
        const data = await response.json();
        return data;

      } catch (error) {
        lastError = error as Error;

        // No reintentar en errores no reintentables
        if (error instanceof ApiError && !this.isRetryableError(error.status)) {
          throw error;
        }

        // Reintentar en errores de red
        if (attempt < maxRetries) {
          console.warn(`Request failed (attempt ${attempt + 1}/${maxRetries + 1}), retrying...`);
          await this.sleep(mergedConfig.retryDelay || DEFAULT_RETRY_DELAY);
          continue;
        }
      }
    }

    // Todos los reintentos agotados
    throw new ApiError(
      503,
      lastError?.message || 'Service unavailable after retries',
      'MAX_RETRIES_EXCEEDED',
      lastError
    );
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' }, config);
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, data: unknown, config?: RequestConfig): Promise<T> {
    return this.request<T>(
      endpoint,
      {
        method: 'POST',
        body: JSON.stringify(data),
      },
      config
    );
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, data: unknown, config?: RequestConfig): Promise<T> {
    return this.request<T>(
      endpoint,
      {
        method: 'PUT',
        body: JSON.stringify(data),
      },
      config
    );
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' }, config);
  }
}

// Crear instancia singleton
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
export const httpClient = new HttpClient(API_BASE_URL);
