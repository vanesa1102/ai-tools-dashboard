# Decisiones de Diseño y Arquitectura

Este documento explica las decisiones técnicas y de arquitectura tomadas durante la refactorización del dashboard de adopción de IA.

## 🏗️ Arquitectura

### Separación de Responsabilidades

Implementamos una arquitectura en capas clara:

```
Presentación (UI) → Hooks (Lógica) → Servicios (Datos) → Mock/API
```

**Beneficios:**
- Código más mantenible y testeable
- Facilita el cambio de fuente de datos (mock → API real)
- Componentes más pequeños y enfocados
- Reutilización de lógica mediante hooks

### Estructura de Carpetas

```
src/
├── app/components/     # Componentes organizados por dominio
│   ├── charts/        # Visualizaciones
│   ├── kpi/           # Métricas clave
│   ├── layout/        # Layout y estados
│   ├── stats/         # Estadísticas
│   └── ui/            # Componentes base
├── hooks/             # Custom hooks
├── services/          # Capa de servicios
├── types/             # Tipos TypeScript
└── mock/              # Datos de prueba
```

**Razón:** Organización por dominio/feature en lugar de por tipo de archivo. Facilita encontrar código relacionado y escalar la aplicación.

## 🎣 Custom Hooks

### useAdoptionMetrics

Centralizamos toda la lógica de datos en un hook personalizado:

```typescript
const { data, loading, error, refetch } = useAdoptionMetrics();
```

**Ventajas:**
- Separa lógica de negocio de la UI
- Reutilizable en múltiples componentes
- Manejo consistente de estados (loading, error, success)
- Facilita testing de lógica de negocio

**Alternativas consideradas:**
- Context API: Descartado por ser overkill para este caso
- Redux: Innecesario para el scope actual
- React Query: Excelente opción para producción, pero agregaba dependencia

## 🔌 Capa de Servicios

### AdoptionService

Abstraemos el acceso a datos en una clase de servicio:

```typescript
class AdoptionService {
  static async getDashboardData(): Promise<DashboardData>
  static calculateMetrics(data: DashboardData)
}
```

**Beneficios:**
- Punto único de acceso a datos
- Fácil migración de mock a API real
- Lógica de transformación de datos centralizada
- Simulación de latencia de red para UX realista

**Patrón:** Service Layer Pattern - común en arquitecturas enterprise

## 📊 Elección de Recharts

### ¿Por qué Recharts?

1. **Composable**: Componentes declarativos que se componen fácilmente
2. **Responsive**: Soporte nativo para diseño responsive
3. **Customizable**: Fácil personalización de estilos
4. **TypeScript**: Excelente soporte de tipos
5. **Bundle size**: Razonable (~100kb gzipped)

### Alternativas Consideradas

- **Chart.js**: Más imperativo, menos React-friendly
- **Victory**: Más pesado, API más compleja
- **D3.js**: Demasiado low-level para este caso
- **Nivo**: Excelente pero bundle más grande

## 🎨 Decisiones de UX

### Estados de UI

Implementamos 4 estados principales:

1. **Loading**: Spinner con mensaje
2. **Error**: Mensaje claro + botón de retry
3. **Empty**: Mensaje cuando no hay datos
4. **Success**: Dashboard completo

**Razón:** Mejora la experiencia del usuario en todos los escenarios posibles.

### Responsive Design

Breakpoints:
- Mobile: < 640px (sm)
- Tablet: 640px - 1024px (sm-lg)
- Desktop: > 1024px (lg)

**Estrategia:**
- Mobile-first approach
- Grid system de Tailwind
- Componentes que se adaptan automáticamente

### Jerarquía Visual

1. **KPIs arriba**: Métricas más importantes primero
2. **Gráfico principal**: Tendencia de adopción (más ancho)
3. **Gráficos secundarios**: Comparación y categorías (grid 2 col)
4. **Stats cards**: Información adicional al final

**Principio:** Progressive disclosure - información más importante primero

## 🔤 TypeScript

### Modelado de Datos

Definimos tipos claros para todo el dominio:

```typescript
interface DashboardData {
  kpis: KPIMetrics;
  adoptionTrend: AdoptionRecord[];
  toolComparison: ToolUsage[];
  categoryBreakdown: CategoryUsage[];
  topStats: {...};
}
```

**Beneficios:**
- Autocomplete en el IDE
- Detección temprana de errores
- Documentación implícita
- Refactoring seguro

### Tipos vs Interfaces

- **Interfaces**: Para estructuras de datos públicas
- **Types**: Para uniones, intersecciones y tipos complejos

## 🎯 Componentes

### Principios Aplicados

1. **Single Responsibility**: Cada componente hace una cosa
2. **Composición**: Componentes pequeños que se combinan
3. **Props explícitas**: Interfaces claras para cada componente
4. **Presentational vs Container**: Separación clara

### Ejemplos

**Container Component:**
```typescript
// Dashboard.tsx - maneja estado y lógica
const { data, loading, error } = useAdoptionMetrics();
```

**Presentational Component:**
```typescript
// KPICard.tsx - solo recibe props y renderiza
function KPICard({ title, value, change }: KPICardProps)
```

## 🚀 Escalabilidad

### Cómo la arquitectura permite escalar

1. **Agregar nuevas visualizaciones**: 
   - Crear componente en `/charts`
   - Agregar datos en mock
   - Usar en página

2. **Integrar API real**:
   - Modificar solo `AdoptionService`
   - Hooks y componentes sin cambios

3. **Agregar filtros**:
   - Extender `useAdoptionMetrics` con parámetros
   - Componentes de UI sin cambios

4. **Testing**:
   - Hooks testeables independientemente
   - Componentes con props mockeables
   - Servicios con datos controlados

## 📦 Gestión de Dependencias

### Dependencias Clave

- **recharts**: Gráficos
- **react-router**: Navegación
- **tailwindcss**: Estilos
- **lucide-react**: Iconos

**Criterio de selección:**
- Mantenimiento activo
- Buena documentación
- TypeScript support
- Bundle size razonable

## 🔄 Manejo de Estado

### Estrategia Actual

- **Local state**: useState para UI local
- **Server state**: Custom hook con useEffect
- **No global state**: No necesario para el scope actual

### Cuándo agregar Redux/Zustand

Considerar cuando:
- Múltiples páginas comparten estado
- Estado complejo con muchas actualizaciones
- Necesidad de time-travel debugging

## 🎨 Estilos

### Tailwind CSS

**Ventajas:**
- Utility-first approach
- No CSS custom necesario
- Purge automático de CSS no usado
- Responsive design fácil

**Convenciones:**
- Clases ordenadas: layout → spacing → colors → typography
- Componentes reutilizables para patrones comunes
- Evitar clases inline muy largas

## 🔐 Mejores Prácticas Aplicadas

1. ✅ **Tipado completo** con TypeScript
2. ✅ **Separación de responsabilidades** clara
3. ✅ **Componentes pequeños** y enfocados
4. ✅ **Custom hooks** para lógica reutilizable
5. ✅ **Manejo de errores** en todos los niveles
6. ✅ **Estados de loading** para mejor UX
7. ✅ **Responsive design** mobile-first
8. ✅ **Código autodocumentado** con nombres claros

## 🎯 Trade-offs

### Decisiones Conscientes

1. **Mock data en JSON**: 
   - ✅ Fácil de modificar
   - ❌ No valida en runtime
   - Alternativa: Zod schemas

2. **No state management library**:
   - ✅ Menos dependencias
   - ❌ Puede ser limitante al escalar
   - Solución: Agregar cuando sea necesario

3. **Tailwind inline**:
   - ✅ Rápido desarrollo
   - ❌ JSX más verboso
   - Alternativa: CSS Modules para componentes complejos

## 📈 Métricas de Calidad

- **Componentes**: Promedio < 100 líneas
- **Funciones**: Promedio < 20 líneas
- **Profundidad de anidación**: Máximo 3 niveles
- **Props por componente**: Máximo 6-8

## 🔮 Futuro

### Mejoras Planificadas

1. **Testing**: Jest + React Testing Library
2. **Storybook**: Documentación de componentes
3. **React Query**: Para manejo de server state
4. **Zod**: Validación de datos en runtime
5. **Vitest**: Tests más rápidos que Jest
6. **MSW**: Mock Service Worker para testing

### Refactorings Futuros

- Extraer configuración de colores a constantes
- Crear theme system para dark mode
- Implementar virtualization para listas grandes
- Agregar animaciones con Framer Motion
