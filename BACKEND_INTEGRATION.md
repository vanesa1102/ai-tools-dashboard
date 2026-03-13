# Integración con Backend - Mejores Prácticas

Este documento explica la implementación de llamadas al backend usando json-server para la sección de Resumen, siguiendo las mejores prácticas de la industria.

## 📋 Arquitectura Implementada

```
┌─────────────────────┐
│   Componente UI     │  ← Presentación (Resumen.tsx)
│   (Resumen.tsx)     │
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│   Custom Hooks      │  ← Manejo de estado
│   - useExecutive    │     (loading, error, data)
│   - useToolsSummary │
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│   Service Layer     │  ← Lógica de negocio
│   (AdoptionService) │     (transformación, fallback)
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│   HTTP Client       │  ← Comunicación HTTP
│   (httpClient.ts)   │     (retry, timeout, errors)
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│   JSON Server       │  ← Backend simulado
│   (db.json)         │     (puerto 3001)
└─────────────────────┘
```

## 🚀 Cómo Usar

### 1. Iniciar el Backend (json-server)

```bash
# Terminal 1: Iniciar json-server
npm run dev:api

# O iniciar todo junto (API + Frontend)
npm run dev:all
```

El servidor estará disponible en `http://localhost:3001`

### 2. Endpoints Disponibles

#### GET /executive-summary
Retorna el resumen ejecutivo con métricas clave.

**Response:**
```json
{
  "teamSize": 200,
  "dailyUsers": 165,
  "dailyPercentage": 82.5,
  "dailyChange": 1.8,
  "frequentUsers": 30,
  "frequentPercentage": 15.0,
  "frequentChange": -6.3,
  "lowUsers": 4,
  "lowPercentage": 2.0,
  "lowChange": -33.3,
  "noUseUsers": 1,
  "noUsePercentage": 0.5,
  "noUseChange": -50.0,
  "adoptionRate": 99.5,
  "lastUpdated": "Marzo 2026"
}
```

#### GET /tools-summary
Retorna el resumen de todas las herramientas.

**Response:**
```json
[
  {
    "id": 1,
    "tool": "ChatGPT",
    "category": "General Tools",
    "daily": 85,
    "frequent": 28,
    "low": 12,
    "noUse": 75,
    "totalUsers": 125
  },
  ...
]
```

## 🎯 Mejores Prácticas Implementadas

### 1. HTTP Client Robusto

**Ubicación:** `src/services/httpClient.ts`

#### Características:

**a) Retry Logic (Reintentos Automáticos)**
```typescript
// Reintenta automáticamente en errores 5xx, 408, 429
for (let attempt = 0; attempt <= maxRetries; attempt++) {
  try {
    const response = await fetch(url);
    // ...
  } catch (error) {
    if (attempt < maxRetries) {
      await this.sleep(retryDelay);
      continue; // Reintentar
    }
  }
}
```

**b) Timeout Handling**
```typescript
// Timeout configurable (default: 10 segundos)
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), timeout);
```

**c) Error Transformation**
```typescript
// Errores tipados y descriptivos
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
```

**d) Configuración Flexible**
```typescript
const httpClient = new HttpClient(API_BASE_URL, {
  timeout: 10000,      // 10 segundos
  retries: 3,          // 3 reintentos
  retryDelay: 1000,    // 1 segundo entre reintentos
});
```

### 2. Service Layer (Capa de Servicio)

**Ubicación:** `src/services/adoptionService.ts`

#### Responsabilidades:
- Lógica de negocio
- Transformación de datos
- Fallback automático a datos mock
- Abstracción de la fuente de datos

```typescript
static async getExecutiveSummary(): Promise<ExecutiveSummaryData> {
  try {
    console.log('📡 Fetching executive summary from API...');
    const data = await httpClient.get<ExecutiveSummaryData>('/executive-summary');
    console.log('✅ Executive summary fetched successfully');
    return data;
  } catch (error) {
    console.warn('⚠️ API unavailable, using mock data:', error);
    // Fallback a datos mock
    await delay(600);
    return dashboardDataByPeriod['30days'].executiveSummary;
  }
}
```

#### Ventajas:
✅ Endpoints dedicados reducen el payload  
✅ Fallback automático si la API falla  
✅ Fácil de testear  
✅ Cambiar backend no afecta componentes  

### 3. Custom Hooks

**Ubicación:** `src/hooks/useExecutiveSummary.ts`, `src/hooks/useToolsSummary.ts`

#### Responsabilidades:
- Manejo de estados de carga
- Manejo de errores
- Refetch capability
- Cleanup en unmount

```typescript
export function useExecutiveSummary(): UseExecutiveSummaryResult {
  const [data, setData] = useState<ExecutiveSummaryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const summaryData = await AdoptionService.getExecutiveSummary();
      setData(summaryData);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
```

#### Ventajas:
✅ Lógica reutilizable  
✅ Estados consistentes  
✅ Fácil de testear  
✅ Separación de concerns  

### 4. Componente UI

**Ubicación:** `src/app/pages/Resumen.tsx`

#### Uso de los hooks:

```typescript
export function Resumen() {
  const { t } = useTranslation();
  
  // Usar custom hooks para data fetching
  const { 
    data: executiveSummary, 
    loading: summaryLoading, 
    error: summaryError,
    refetch: refetchSummary 
  } = useExecutiveSummary();
  
  const { 
    data: toolsData, 
    loading: toolsLoading, 
    error: toolsError,
    refetch: refetchTools 
  } = useToolsSummary();

  // Combinar estados
  const loading = summaryLoading || toolsLoading;
  const error = summaryError || toolsError;
  
  // Refetch ambas fuentes
  const refetch = async () => {
    await Promise.all([refetchSummary(), refetchTools()]);
  };

  // Manejo de estados
  if (loading) return <ResumenSkeleton />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;
  if (!executiveSummary || !toolsData) return <EmptyState />;

  return <div>...</div>;
}
```

#### Ventajas:
✅ Componente enfocado solo en UI  
✅ Estados de carga claros  
✅ Manejo de errores con retry  
✅ Type-safe  

## 🔄 Flujo de Datos

### Flujo Exitoso:

```
1. Usuario abre página Resumen
   ↓
2. useExecutiveSummary() se ejecuta
   ↓
3. AdoptionService.getExecutiveSummary()
   ↓
4. httpClient.get('/executive-summary')
   ↓
5. fetch('http://localhost:3001/executive-summary')
   ↓
6. json-server responde con datos
   ↓
7. Datos se parsean y retornan
   ↓
8. Hook actualiza estado: data, loading=false
   ↓
9. Componente renderiza con datos
```

### Flujo con Error (con Fallback):

```
1. Usuario abre página Resumen
   ↓
2. useExecutiveSummary() se ejecuta
   ↓
3. AdoptionService.getExecutiveSummary()
   ↓
4. httpClient.get('/executive-summary')
   ↓
5. fetch falla (json-server no está corriendo)
   ↓
6. httpClient reintenta 3 veces
   ↓
7. Todos los reintentos fallan
   ↓
8. catch block en AdoptionService
   ↓
9. Fallback a datos mock
   ↓
10. Hook actualiza estado: data (mock), loading=false
   ↓
11. Componente renderiza con datos mock
```

## 📊 Manejo de Estados

### Estados de Carga

```typescript
// Estado inicial
{ loading: true, data: null, error: null }

// Cargando
{ loading: true, data: null, error: null }

// Éxito
{ loading: false, data: {...}, error: null }

// Error
{ loading: false, data: null, error: Error }
```

### UI por Estado

```typescript
if (loading) return <ResumenSkeleton />;        // Skeleton loader
if (error) return <ErrorState onRetry={...} />; // Error con retry
if (!data) return <EmptyState />;               // Sin datos
return <Content data={data} />;                 // Contenido
```

## 🛠️ Configuración

### Variables de Entorno

**Archivo:** `.env`

```env
VITE_API_URL=http://localhost:3001
```

### Modificar el Puerto

Si necesitas cambiar el puerto de json-server:

1. Actualiza `package.json`:
```json
"dev:api": "json-server --watch db.json --port 3002"
```

2. Actualiza `.env`:
```env
VITE_API_URL=http://localhost:3002
```

## 🧪 Testing

### Probar con API Real

```bash
# Terminal 1
npm run dev:api

# Terminal 2
npm run dev

# Abre http://localhost:5173 y ve a Resumen
# Verás en consola: "📡 Fetching executive summary from API..."
# Luego: "✅ Executive summary fetched successfully"
```

### Probar Fallback (sin API)

```bash
# NO inicies json-server, solo el frontend
npm run dev

# Abre http://localhost:5173 y ve a Resumen
# Verás en consola: "⚠️ API unavailable, using mock data"
# La página funcionará con datos mock
```

### Probar Retry Logic

1. Inicia json-server
2. Abre la página Resumen
3. Detén json-server (Ctrl+C)
4. Recarga la página
5. Verás en consola los reintentos:
   - "Request failed (attempt 1/4), retrying..."
   - "Request failed (attempt 2/4), retrying..."
   - "Request failed (attempt 3/4), retrying..."
   - "⚠️ API unavailable, using mock data"

## 📈 Ventajas de esta Arquitectura

### Mantenibilidad
- Código organizado por responsabilidades
- Fácil de entender y modificar
- Cambios aislados no afectan otras capas

### Testabilidad
- Cada capa se puede testear independientemente
- Mocks fáciles de crear
- Cobertura de tests más alta

### Escalabilidad
- Fácil agregar nuevos endpoints
- Reutilización de lógica
- Patrones consistentes

### Resiliencia
- Retry logic evita fallos temporales
- Fallback a datos mock
- Timeout evita requests colgados
- Errores descriptivos

### Developer Experience
- TypeScript para type safety
- Logs descriptivos en consola
- Errores claros
- Documentación inline

## 🔍 Debugging

### Ver Requests en Consola

Los logs están implementados en el servicio:

```typescript
console.log('📡 Fetching executive summary from API...');
console.log('✅ Executive summary fetched successfully');
console.warn('⚠️ API unavailable, using mock data:', error);
```

### Ver Requests en Network Tab

1. Abre DevTools (F12)
2. Ve a la pestaña Network
3. Filtra por "Fetch/XHR"
4. Verás las llamadas a `http://localhost:3001/executive-summary`

### Ver Estado de json-server

```bash
# En la terminal donde corre json-server verás:
GET /executive-summary 200 15.123 ms - 234
```

## 📚 Recursos Adicionales

- [json-server Documentation](https://github.com/typicode/json-server)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [React Hooks](https://react.dev/reference/react)
- [TypeScript](https://www.typescriptlang.org/docs/)

## 🎓 Conceptos Clave

### Separation of Concerns
Cada capa tiene una responsabilidad única y bien definida.

### Single Responsibility Principle
Cada función/clase hace una sola cosa y la hace bien.

### DRY (Don't Repeat Yourself)
Lógica reutilizable en hooks y servicios.

### Error Handling
Manejo robusto de errores en cada capa.

### Type Safety
TypeScript asegura tipos correctos en toda la aplicación.

### Graceful Degradation
La aplicación funciona incluso si la API falla (fallback a mock).
