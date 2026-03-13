# Decisiones de Diseño y Arquitectura

## 📋 Índice

- [Componentes y Responsabilidades](#componentes-y-responsabilidades)
- [Herramientas Elegidas](#herramientas-elegidas)
- [Alternativas Evaluadas](#alternativas-evaluadas)
- [Criterios de UX Utilizados](#criterios-de-ux-utilizados)

---

## 🏗️ Componentes y Responsabilidades

### Arquitectura en Capas

El proyecto sigue una arquitectura en capas clara que separa responsabilidades:

```
┌─────────────────────────────────────────┐
│         Capa de Presentación            │
│  (Páginas y Componentes UI)             │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         Capa de Lógica                   │
│  (Custom Hooks y Contextos)              │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         Capa de Servicios                │
│  (AdoptionService, HttpClient)           │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         Capa de Datos                    │
│  (API / json-server)                     │
└─────────────────────────────────────────┘
```

### 1. Componentes de Presentación

#### Páginas (Container Components)

**Dashboard.tsx**
- **Responsabilidad**: Orquestar la visualización de gráficos y métricas
- **Lógica**: Consume hooks para obtener datos según el período seleccionado
- **Estado**: Maneja loading, error y success states
- **Composición**: Combina KPISection, gráficos y layout

**Resumen.tsx**
- **Responsabilidad**: Mostrar resumen ejecutivo con datos de API
- **Lógica**: Integración con backend usando custom hooks
- **Estado**: Manejo de estados de carga con skeleton loaders
- **Composición**: ExecutiveSummary + tabla de herramientas

**Configuracion.tsx**
- **Responsabilidad**: Permitir configuración de período e idioma
- **Lógica**: Actualiza contextos globales (Period, Language)
- **UI**: Botones de selección con estado activo visual

#### Componentes de Visualización (Presentational Components)

**Charts/**
- `AdoptionTrendChart.tsx`: Gráfico de líneas con tendencias temporales
- `ToolComparisonChart.tsx`: Gráfico de barras comparativo
- `CodingToolsEvolutionChart.tsx`: Evolución de herramientas de código
- `GeneralToolsEvolutionChart.tsx`: Evolución de herramientas generales
- `CategoryUsageChart.tsx`: Distribución por categorías

**Responsabilidades comunes:**
- Recibir datos como props (sin lógica de negocio)
- Renderizar visualizaciones con Recharts
- Responsive design automático
- Tooltips informativos
- Colores consistentes con el tema

**KPI/**
- `KPICard.tsx`: Tarjeta individual de métrica
- `KPISection.tsx`: Contenedor de múltiples KPIs
- `KPISectionSkeleton.tsx`: Estado de carga

**Responsabilidades:**
- Mostrar métricas con formato adecuado
- Indicadores visuales de cambio (↑↓)
- Colores semánticos (verde/rojo)

**Layout/**
- `DashboardLayout.tsx`: Layout principal con sidebar
- `ErrorState.tsx`: Estado de error con retry
- `LoadingState.tsx`: Spinner de carga
- `EmptyState.tsx`: Estado sin datos
- `ResumenSkeleton.tsx`: Skeleton loader específico

**Responsabilidades:**
- Proporcionar estructura consistente
- Manejo de estados de UI
- Accesibilidad (ARIA labels)

### 2. Capa de Lógica (Custom Hooks)

**useAdoptionTrend.ts**
```typescript
// Responsabilidad: Obtener tendencias de adopción por período
// Input: TimePeriod ('30days' | '90days' | '6months')
// Output: { data, loading, error, refetch }
```

**useKPIs.ts**
```typescript
// Responsabilidad: Obtener KPIs generales
// Output: { data, loading, error, refetch }
```

**useResumenData.ts**
```typescript
// Responsabilidad: Obtener datos de resumen ejecutivo
// Combina: Executive summary + Tools summary
// Output: { executiveSummary, toolsData, loading, error, refetch }
```

**useToolsEvolution.ts**
```typescript
// Responsabilidad: Obtener evolución de herramientas
// Input: TimePeriod, ToolType ('coding' | 'general')
// Output: { data, loading, error, refetch }
```

**Patrón común:**
- Estado local con useState (data, loading, error)
- Efecto con useEffect para fetch inicial
- Función refetch para reintentos
- Cleanup en unmount

### 3. Capa de Servicios

**AdoptionService**
```typescript
class AdoptionService {
  // Métodos estáticos para cada endpoint
  static async getExecutiveSummary(): Promise<ExecutiveSummaryData>
  static async getToolsSummary(): Promise<ToolsSummaryData[]>
  static async getKPIs(): Promise<KPIsData>
  static async getAdoptionTrend(period: TimePeriod)
  // ... más métodos
}
```

**Responsabilidades:**
- Abstracción de llamadas HTTP
- Transformación de datos si es necesario
- Logging de operaciones
- Punto único de acceso a datos

**HttpClient**
```typescript
class HttpClient {
  async get<T>(endpoint: string): Promise<T>
  // Retry logic, timeout, error handling
}
```

**Responsabilidades:**
- Manejo de reintentos (3 intentos)
- Timeout configurable (10s)
- Transformación de errores
- Headers y configuración base

### 4. Contextos Globales

**LanguageContext**
- **Estado**: `language: 'es' | 'en'`
- **Acciones**: `setLanguage(lang)`
- **Uso**: Cambio de idioma en toda la app

**PeriodContext**
- **Estado**: `period: '30days' | '90days' | '6months'`
- **Acciones**: `setPeriod(period)`
- **Uso**: Filtro temporal en gráficos

**ThemeContext**
- **Estado**: `theme: 'light' | 'dark'`
- **Acciones**: `setTheme(theme)`
- **Uso**: Modo claro/oscuro (preparado para futuro)

---

## 🛠️ Herramientas Elegidas

### 1. React 18.3
**Por qué:**
- Concurrent features para mejor performance
- Suspense para lazy loading
- Automatic batching de estados
- Hooks modernos y estables

**Uso en el proyecto:**
- Componentes funcionales exclusivamente
- Hooks personalizados para lógica reutilizable
- Context API para estado global

### 2. TypeScript 5.x
**Por qué:**
- Type safety en toda la aplicación
- Autocomplete y IntelliSense
- Detección temprana de errores
- Mejor refactoring

**Uso en el proyecto:**
- Interfaces para todos los datos
- Tipos estrictos en props
- Generics en servicios y hooks
- Enums para valores constantes

### 3. Vite 6.x
**Por qué:**
- Build ultrarrápido con esbuild
- HMR instantáneo
- Optimización automática
- Mejor DX que webpack

**Configuración:**
- React plugin para JSX
- Path aliases (@/)
- Optimización de chunks
- Build para producción optimizado

### 4. Tailwind CSS 4.x
**Por qué:**
- Utility-first approach
- No CSS custom necesario
- Purge automático (bundle pequeño)
- Responsive design fácil
- Consistencia visual

**Configuración:**
- Colores personalizados de Mercado Libre
- Breakpoints estándar
- Plugins: forms, typography
- JIT mode para desarrollo rápido

### 5. Recharts 2.15
**Por qué:**
- Componentes declarativos
- Responsive nativo
- Customizable
- TypeScript support
- Bundle size razonable (~100kb)

**Uso:**
- LineChart para tendencias
- BarChart para comparaciones
- AreaChart para evolución
- Tooltips personalizados
- Colores consistentes

### 6. React Router 7
**Por qué:**
- Routing declarativo
- Lazy loading de rutas
- Nested routes
- Type-safe navigation

**Estructura:**
```typescript
/ → Resumen (landing)
/dashboard → Gráficos y análisis
/configuracion → Ajustes
```

### 7. json-server
**Por qué:**
- Mock API rápido para desarrollo
- REST API completo
- Sin configuración compleja
- Perfecto para prototipos

**Endpoints:**
- GET /executive-summary
- GET /tools-summary
- GET /kpis
- GET /adoption-trend-{period}
- GET /tool-comparison
- GET /category-usage

### 8. Radix UI
**Por qué:**
- Componentes accesibles por defecto
- Unstyled (fácil customización)
- Keyboard navigation
- ARIA compliant

**Componentes usados:**
- Accordion, Dialog, Dropdown
- Tooltip, Tabs, Select
- (Preparados para uso futuro)

---

## 🔄 Alternativas Evaluadas

### Librerías de Gráficos

#### ✅ Recharts (Elegida)
**Pros:**
- Componentes React nativos
- API declarativa simple
- Responsive out-of-the-box
- TypeScript support excelente
- Bundle size aceptable

**Contras:**
- Menos opciones de customización que D3
- Performance limitada con datasets muy grandes

#### ❌ Chart.js + react-chartjs-2
**Pros:**
- Muy popular y maduro
- Excelente documentación
- Muchos tipos de gráficos

**Contras:**
- API más imperativa
- Menos "React-friendly"
- Configuración más verbosa

**Decisión:** Recharts por su API declarativa y mejor integración con React.

#### ❌ Victory
**Pros:**
- Muy customizable
- Animaciones suaves
- Componentes modulares

**Contras:**
- Bundle size más grande
- API más compleja
- Curva de aprendizaje mayor

**Decisión:** Recharts es más simple para este caso de uso.

#### ❌ D3.js
**Pros:**
- Máxima flexibilidad
- Visualizaciones complejas
- Control total

**Contras:**
- Muy low-level
- Curva de aprendizaje alta
- No es declarativo
- Requiere mucho código

**Decisión:** Demasiado complejo para las necesidades del proyecto.

### State Management

#### ✅ Context API + Custom Hooks (Elegida)
**Pros:**
- Built-in en React
- Sin dependencias extra
- Suficiente para el scope actual
- Fácil de entender

**Contras:**
- No escala tan bien como Redux
- Sin DevTools avanzadas

**Decisión:** Suficiente para estado global simple (idioma, período).

#### ❌ Redux Toolkit
**Pros:**
- Excelente para apps grandes
- DevTools potentes
- Middleware ecosystem

**Contras:**
- Boilerplate adicional
- Overkill para este proyecto
- Curva de aprendizaje

**Decisión:** No necesario para el scope actual.

#### ❌ Zustand
**Pros:**
- API simple
- Sin boilerplate
- Bundle pequeño

**Contras:**
- Dependencia adicional
- Context API es suficiente

**Decisión:** Context API cubre las necesidades.

### Data Fetching

#### ✅ Custom Hooks + Fetch (Elegida)
**Pros:**
- Control total
- Sin dependencias
- Lógica personalizada
- Aprendizaje del patrón

**Contras:**
- Más código manual
- Sin cache automático

**Decisión:** Suficiente para el proyecto y educativo.

#### ❌ React Query / TanStack Query
**Pros:**
- Cache automático
- Refetch inteligente
- DevTools
- Optimistic updates

**Contras:**
- Dependencia adicional
- Overkill para este caso

**Decisión:** Custom hooks son suficientes, pero React Query sería ideal para producción.

#### ❌ SWR
**Pros:**
- Simple y ligero
- Revalidación automática
- Cache integrado

**Contras:**
- Menos features que React Query
- Dependencia adicional

**Decisión:** No necesario para el scope actual.

### Styling

#### ✅ Tailwind CSS (Elegida)
**Pros:**
- Desarrollo rápido
- Consistencia visual
- Purge automático
- Responsive fácil

**Contras:**
- Clases largas en JSX
- Curva de aprendizaje inicial

**Decisión:** Ideal para desarrollo rápido y consistente.

#### ❌ CSS Modules
**Pros:**
- Scoped styles
- CSS tradicional
- Sin dependencias

**Contras:**
- Más archivos
- Menos utility-first
- Más código CSS

**Decisión:** Tailwind es más rápido.

#### ❌ Styled Components / Emotion
**Pros:**
- CSS-in-JS
- Dynamic styling
- Theming potente

**Contras:**
- Runtime overhead
- Bundle size mayor
- Complejidad adicional

**Decisión:** Tailwind es más performante.

---

## 🎨 Criterios de UX Utilizados

### 1. Jerarquía Visual Clara

**Principio:** La información más importante debe ser la más visible.

**Implementación:**
```
1. KPIs principales (arriba, grande)
   ↓
2. Gráfico de tendencias (principal, ancho completo)
   ↓
3. Gráficos secundarios (grid 2 columnas)
   ↓
4. Información adicional (stats cards)
```

**Justificación:**
- Los usuarios ven primero las métricas clave
- Progressive disclosure de información
- Escaneo en patrón F

### 2. Estados de UI Completos

**Principio:** Siempre mostrar feedback al usuario.

**Estados implementados:**

**Loading State**
```typescript
if (loading) return <LoadingState />
```
- Spinner animado
- Mensaje descriptivo
- Skeleton loaders en tablas

**Error State**
```typescript
if (error) return <ErrorState error={error} onRetry={refetch} />
```
- Mensaje de error claro
- Botón de reintentar
- Icono visual

**Empty State**
```typescript
if (!data) return <EmptyState />
```
- Mensaje informativo
- Sugerencias de acción
- Icono ilustrativo

**Success State**
```typescript
return <Dashboard data={data} />
```
- Contenido completo
- Interacciones habilitadas

**Justificación:**
- Reduce ansiedad del usuario
- Comunica el estado del sistema
- Proporciona acciones claras

### 3. Responsive Design Mobile-First

**Principio:** Diseñar primero para móvil, luego escalar.

**Breakpoints:**
```css
/* Mobile: < 640px */
- Stack vertical
- 1 columna
- Texto más grande

/* Tablet: 640px - 1024px */
- Grid 2 columnas
- KPIs en 2x2
- Gráficos apilados

/* Desktop: > 1024px */
- Grid 4 columnas
- KPIs en fila
- Gráficos en grid
```

**Justificación:**
- Mayoría de usuarios en móvil
- Mejor performance en dispositivos pequeños
- Progressive enhancement

### 4. Feedback Visual Inmediato

**Principio:** Toda acción debe tener feedback visual.

**Implementaciones:**

**Hover States**
```css
hover:bg-gray-100 transition-colors
```

**Active States**
```css
active:scale-95 transform
```

**Loading States**
```css
animate-spin (spinners)
animate-pulse (skeletons)
```

**Cambios de Estado**
```typescript
// Indicadores de cambio en KPIs
{change > 0 ? '↑' : '↓'}
{change > 0 ? 'text-green-600' : 'text-red-600'}
```

**Justificación:**
- Confirma que la acción fue registrada
- Reduce incertidumbre
- Mejora percepción de velocidad

### 5. Consistencia Visual

**Principio:** Elementos similares deben verse similares.

**Implementaciones:**

**Colores Semánticos**
```typescript
const colors = {
  success: 'green-600',
  error: 'red-600',
  warning: 'yellow-600',
  info: 'blue-600',
  primary: 'yellow-400', // ML yellow
}
```

**Espaciado Consistente**
```css
gap-4 (1rem)
gap-6 (1.5rem)
gap-8 (2rem)
```

**Tipografía**
```css
text-sm (0.875rem)
text-base (1rem)
text-lg (1.125rem)
text-xl (1.25rem)
text-2xl (1.5rem)
```

**Justificación:**
- Reduce carga cognitiva
- Aspecto profesional
- Fácil de mantener

### 6. Accesibilidad (A11y)

**Principio:** Todos deben poder usar la aplicación.

**Implementaciones:**

**Contraste de Colores**
- Ratio mínimo 4.5:1 para texto
- Ratio mínimo 3:1 para elementos grandes

**Navegación por Teclado**
```typescript
<button
  onClick={handleClick}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
>
```

**ARIA Labels**
```typescript
<button aria-label="Cambiar a período de 30 días">
  30 días
</button>
```

**Focus Visible**
```css
focus:ring-2 focus:ring-blue-500 focus:outline-none
```

**Justificación:**
- Inclusión
- Cumplimiento de estándares
- Mejor UX para todos

### 7. Performance Percibida

**Principio:** La app debe sentirse rápida, incluso si no lo es.

**Técnicas:**

**Skeleton Loaders**
```typescript
<ResumenSkeleton /> // Muestra estructura mientras carga
```

**Optimistic UI**
```typescript
// Actualiza UI antes de confirmar con servidor
setLanguage(newLang) // Inmediato
await saveLanguage(newLang) // Async
```

**Lazy Loading**
```typescript
const Dashboard = lazy(() => import('./pages/Dashboard'))
```

**Transiciones Suaves**
```css
transition-all duration-200
```

**Justificación:**
- Reduce percepción de espera
- Mejora satisfacción del usuario
- Mantiene engagement

### 8. Información Contextual

**Principio:** Proporcionar contexto cuando sea necesario.

**Implementaciones:**

**Tooltips en Gráficos**
```typescript
<Tooltip content={`${tool}: ${value} usuarios`} />
```

**Mensajes de Error Descriptivos**
```typescript
"No se pudieron cargar los datos. Por favor, intenta de nuevo."
```

**Indicadores de Cambio**
```typescript
<span className="text-xs text-gray-500">
  vs. período anterior
</span>
```

**Justificación:**
- Reduce confusión
- Ayuda a tomar decisiones
- Educa al usuario

### 9. Diseño Minimalista

**Principio:** Menos es más. Eliminar lo innecesario.

**Implementaciones:**

**Espacios en Blanco**
- Padding generoso
- Márgenes claros
- Separación visual

**Colores Limitados**
- Paleta de 3-4 colores principales
- Grises para texto
- Colores semánticos para estados

**Tipografía Simple**
- 1-2 fuentes máximo
- Jerarquía clara (tamaños)
- Peso variable para énfasis

**Justificación:**
- Reduce carga cognitiva
- Enfoca atención
- Aspecto profesional

### 10. Internacionalización (i18n)

**Principio:** Preparar para múltiples idiomas desde el inicio.

**Implementación:**

**Sistema de Traducciones**
```typescript
const translations = {
  es: { 'dashboard.title': 'Panel de Control' },
  en: { 'dashboard.title': 'Dashboard' }
}
```

**Hook de Traducción**
```typescript
const { t } = useTranslation()
<h1>{t('dashboard.title')}</h1>
```

**Formato de Números**
```typescript
new Intl.NumberFormat(language).format(value)
```

**Justificación:**
- Alcance global
- Mejor UX para usuarios no hispanohablantes
- Escalabilidad

---

## 📊 Métricas de Calidad UX

### Tiempo de Carga
- **Objetivo**: < 3 segundos para First Contentful Paint
- **Implementación**: Code splitting, lazy loading, optimización de assets

### Interactividad
- **Objetivo**: < 100ms para feedback visual
- **Implementación**: Transiciones CSS, optimistic UI

### Accesibilidad
- **Objetivo**: WCAG 2.1 Level AA
- **Implementación**: Contraste, keyboard nav, ARIA labels

### Responsive
- **Objetivo**: Funcional en todos los dispositivos
- **Implementación**: Mobile-first, breakpoints, touch-friendly

---

## 🎯 Conclusión

Las decisiones de diseño y arquitectura se tomaron con los siguientes principios en mente:

1. **Simplicidad**: Código fácil de entender y mantener
2. **Escalabilidad**: Preparado para crecer sin refactoring mayor
3. **Performance**: Optimizado para carga rápida y UX fluida
4. **Accesibilidad**: Usable por todos los usuarios
5. **Mantenibilidad**: Estructura clara y documentada

El resultado es un dashboard profesional, performante y fácil de mantener que cumple con los estándares de la industria.
