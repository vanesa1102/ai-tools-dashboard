# 💻 Ejemplos de Código - Refactorización

Este documento muestra ejemplos concretos del código antes y después de la refactorización.

---

## 📊 Ejemplo 1: Dashboard Page

### ❌ ANTES (Código Generado)

```typescript
import { Users, TrendingUp, Zap, Target } from 'lucide-react';
import { KPICard } from '../components/KPICard';
import { AdoptionChart } from '../components/AdoptionChart';

export function Dashboard() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title="Total Active Users"
          value="25,480"  // ❌ Hardcoded
          change={12.5}
          icon={Users}
          iconColor="text-purple-600"
          iconBg="bg-purple-100"
        />
        {/* Más KPIs hardcoded... */}
      </div>
      
      <AdoptionChart /> {/* ❌ Datos internos */}
      
      {/* ❌ Sin loading state */}
      {/* ❌ Sin error handling */}
      {/* ❌ Sin empty state */}
    </div>
  );
}
```

**Problemas:**
- Datos hardcodeados directamente en JSX
- Sin manejo de estados (loading, error, empty)
- Sin separación de responsabilidades
- Difícil de testear

### ✅ DESPUÉS (Refactorizado)

```typescript
import { useAdoptionMetrics } from '../../hooks/useAdoptionMetrics';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { LoadingState } from '../components/layout/LoadingState';
import { ErrorState } from '../components/layout/ErrorState';
import { EmptyState } from '../components/layout/EmptyState';
import { KPISection } from '../components/kpi/KPISection';
import { AdoptionTrendChart } from '../components/charts/AdoptionTrendChart';
import { ToolComparisonChart } from '../components/charts/ToolComparisonChart';
import { CategoryUsageChart } from '../components/charts/CategoryUsageChart';
import { StatsCard } from '../components/stats/StatsCard';

export function Dashboard() {
  // ✅ Hook maneja toda la lógica de datos
  const { data, loading, error, refetch } = useAdoptionMetrics();

  // ✅ Manejo de loading state
  if (loading) {
    return <LoadingState />;
  }

  // ✅ Manejo de error state con retry
  if (error) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  // ✅ Manejo de empty state
  if (!data) {
    return <EmptyState />;
  }

  // ✅ Datos desde hook, componentes limpios
  return (
    <DashboardLayout>
      <KPISection metrics={data.kpis} />
      
      <div className="space-y-6">
        <AdoptionTrendChart data={data.adoptionTrend} />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ToolComparisonChart data={data.toolComparison} />
          <CategoryUsageChart data={data.categoryBreakdown} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatsCard
          title="Most Popular Tool"
          value={data.topStats.mostPopular.tool}
          subtitle={`${data.topStats.mostPopular.users.toLocaleString()} active users`}
          badge={{ text: 'Top', variant: 'purple' }}
        />
        {/* Más stats cards... */}
      </div>
    </DashboardLayout>
  );
}
```

**Mejoras:**
- ✅ Datos desde custom hook
- ✅ Todos los estados manejados
- ✅ Componentes pequeños y enfocados
- ✅ Fácil de testear y mantener

---

## 🎣 Ejemplo 2: Custom Hook

### ✅ useAdoptionMetrics Hook

```typescript
import { useState, useEffect } from 'react';
import { AdoptionService } from '../services/adoptionService';
import type { DashboardData } from '../types';

interface UseAdoptionMetricsResult {
  data: DashboardData | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/**
 * Custom hook for managing AI adoption metrics
 * Handles data fetching, loading states, and error handling
 */
export function useAdoptionMetrics(): UseAdoptionMetricsResult {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // ✅ Usa servicio para obtener datos
      const dashboardData = await AdoptionService.getDashboardData();
      setData(dashboardData);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch data'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchData, // ✅ Permite reintentar
  };
}
```

**Uso en componente:**

```typescript
function Dashboard() {
  const { data, loading, error, refetch } = useAdoptionMetrics();
  
  // Manejo de estados...
}
```

---

## 🔌 Ejemplo 3: Service Layer

### ✅ AdoptionService

```typescript
import type { DashboardData } from '../types';
import mockData from '../mock/dashboardData.json';

// Simula latencia de red
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class AdoptionService {
  /**
   * Fetch dashboard data
   * En producción, esto llamaría a una API real
   */
  static async getDashboardData(): Promise<DashboardData> {
    // ✅ Simula latencia de API
    await delay(800);
    
    // ✅ Retorna datos mock (fácil cambiar a fetch real)
    return mockData as DashboardData;
  }

  /**
   * Calculate derived metrics from raw data
   */
  static calculateMetrics(data: DashboardData) {
    const totalUsers = data.kpis.totalActiveUsers;
    const avgEngagement = data.toolComparison.reduce(
      (sum, tool) => sum + tool.engagement, 
      0
    ) / data.toolComparison.length;
    
    return {
      totalUsers,
      avgEngagement: Math.round(avgEngagement),
      toolCount: data.toolComparison.length,
      categoryCount: data.categoryBreakdown.length,
    };
  }
}
```

**Migración a API real (futuro):**

```typescript
export class AdoptionService {
  static async getDashboardData(): Promise<DashboardData> {
    // ✅ Solo cambiar esta función
    const response = await fetch('/api/dashboard', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch dashboard data');
    }
    
    return response.json();
  }
}
```

---

## 📊 Ejemplo 4: Componentes de Charts

### ❌ ANTES (Datos Hardcoded)

```typescript
import { AreaChart, Area, XAxis, YAxis } from 'recharts';

// ❌ Datos hardcoded en el componente
const data = [
  { month: 'Jan', ChatGPT: 4000, MidJourney: 2400 },
  { month: 'Feb', ChatGPT: 4500, MidJourney: 2800 },
  // ...
];

export function AdoptionChart() {
  return (
    <Card>
      <AreaChart data={data}>
        {/* ... */}
      </AreaChart>
    </Card>
  );
}
```

### ✅ DESPUÉS (Props Tipadas)

```typescript
import { AreaChart, Area, XAxis, YAxis } from 'recharts';
import { Card } from '../ui/card';
import type { AdoptionRecord } from '../../../types';

// ✅ Props tipadas
interface AdoptionTrendChartProps {
  data: AdoptionRecord[];
}

export function AdoptionTrendChart({ data }: AdoptionTrendChartProps) {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          AI Tool Adoption Trend
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          Monthly active users across AI tools
        </p>
      </div>
      
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          {/* Configuración del gráfico... */}
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
```

**Uso:**

```typescript
// ✅ Datos desde hook
const { data } = useAdoptionMetrics();

<AdoptionTrendChart data={data.adoptionTrend} />
```

---

## 🎨 Ejemplo 5: Componentes de Layout

### ✅ LoadingState

```typescript
export function LoadingState() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent" />
        <p className="mt-4 text-gray-600">Loading dashboard data...</p>
      </div>
    </div>
  );
}
```

### ✅ ErrorState

```typescript
import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  error: Error;
  onRetry?: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center max-w-md">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Failed to load dashboard data
        </h3>
        <p className="text-gray-600 mb-4">{error.message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}
```

### ✅ EmptyState

```typescript
import { Database } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({ 
  title = 'No data available', 
  description = 'There is no data to display at this time.' 
}: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center max-w-md">
        <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
```

---

## 📦 Ejemplo 6: Tipos TypeScript

### ✅ Tipos Completos

```typescript
// Core domain types
export type UsageLevel = 'No Use' | 'Low' | 'Frequent' | 'Daily';

export interface Tool {
  id: string;
  name: string;
  category: string;
  description?: string;
}

export interface AdoptionRecord {
  month: string;
  [toolName: string]: number | string; // ✅ Flexible para múltiples tools
}

export interface ToolUsage {
  tool: string;
  users: number;
  engagement: number;
}

export interface CategoryUsage {
  category: string;
  value: number;
}

export interface KPIMetrics {
  totalActiveUsers: number;
  adoptionRate: number;
  activeTools: number;
  engagementScore: number;
  changes: {
    totalActiveUsers: number;
    adoptionRate: number;
    activeTools: number;
    engagementScore: number;
  };
}

// ✅ Tipo principal que agrupa todo
export interface DashboardData {
  kpis: KPIMetrics;
  adoptionTrend: AdoptionRecord[];
  toolComparison: ToolUsage[];
  categoryBreakdown: CategoryUsage[];
  topStats: {
    mostPopular: { tool: string; users: number };
    fastestGrowing: { tool: string; users: number; growth: number };
    avgSessionTime: { minutes: number; change: number };
  };
}
```

**Beneficios:**
- ✅ Autocomplete en IDE
- ✅ Validación en tiempo de desarrollo
- ✅ Documentación implícita
- ✅ Refactoring seguro

---

## 🎯 Ejemplo 7: Componentes Reutilizables

### ✅ KPISection (Composición)

```typescript
import { Users, TrendingUp, Zap, Target } from 'lucide-react';
import { KPICard } from './KPICard';
import type { KPIMetrics } from '../../../types';

interface KPISectionProps {
  metrics: KPIMetrics;
}

// ✅ Componente que compone múltiples KPICards
export function KPISection({ metrics }: KPISectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <KPICard
        title="Total Active Users"
        value={metrics.totalActiveUsers.toLocaleString()}
        change={metrics.changes.totalActiveUsers}
        icon={Users}
        iconColor="text-purple-600"
        iconBg="bg-purple-100"
      />
      <KPICard
        title="Adoption Rate"
        value={`${metrics.adoptionRate}%`}
        change={metrics.changes.adoptionRate}
        icon={TrendingUp}
        iconColor="text-blue-600"
        iconBg="bg-blue-100"
      />
      <KPICard
        title="Active AI Tools"
        value={metrics.activeTools}
        change={metrics.changes.activeTools}
        icon={Zap}
        iconColor="text-green-600"
        iconBg="bg-green-100"
      />
      <KPICard
        title="Engagement Score"
        value={metrics.engagementScore}
        change={metrics.changes.engagementScore}
        icon={Target}
        iconColor="text-orange-600"
        iconBg="bg-orange-100"
      />
    </div>
  );
}
```

### ✅ StatsCard (Reutilizable)

```typescript
interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  badge?: {
    text: string;
    variant: 'purple' | 'green' | 'blue';
  };
}

const badgeStyles = {
  purple: 'bg-purple-100 text-purple-700',
  green: 'bg-green-100 text-green-700',
  blue: 'bg-blue-100 text-blue-700',
};

export function StatsCard({ title, value, subtitle, badge }: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-gray-700">{title}</h4>
        {badge && (
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${badgeStyles[badge.variant]}`}>
            {badge.text}
          </span>
        )}
      </div>
      <p className="text-2xl font-semibold text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}
```

**Uso:**

```typescript
<StatsCard
  title="Most Popular Tool"
  value="ChatGPT"
  subtitle="8,500 active users"
  badge={{ text: 'Top', variant: 'purple' }}
/>
```

---

## 🧪 Ejemplo 8: Testing (Preparado para)

### Hook Testing

```typescript
import { renderHook, waitFor } from '@testing-library/react';
import { useAdoptionMetrics } from './useAdoptionMetrics';

describe('useAdoptionMetrics', () => {
  it('should load data successfully', async () => {
    const { result } = renderHook(() => useAdoptionMetrics());
    
    // Initial state
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBe(null);
    
    // After loading
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    
    expect(result.current.data).toBeDefined();
    expect(result.current.error).toBe(null);
  });
});
```

### Component Testing

```typescript
import { render, screen } from '@testing-library/react';
import { KPICard } from './KPICard';
import { Users } from 'lucide-react';

describe('KPICard', () => {
  it('should render with positive change', () => {
    render(
      <KPICard
        title="Total Users"
        value="25,480"
        change={12.5}
        icon={Users}
        iconColor="text-purple-600"
        iconBg="bg-purple-100"
      />
    );
    
    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('25,480')).toBeInTheDocument();
    expect(screen.getByText('↑ 12.5%')).toBeInTheDocument();
  });
});
```

---

## 🔄 Ejemplo 9: Migración a API Real

### Paso 1: Actualizar Service

```typescript
// services/adoptionService.ts

export class AdoptionService {
  private static baseURL = process.env.VITE_API_URL || 'http://localhost:3000';
  
  static async getDashboardData(): Promise<DashboardData> {
    try {
      const response = await fetch(`${this.baseURL}/api/dashboard`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.getToken()}`,
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      throw error;
    }
  }
  
  private static getToken(): string {
    return localStorage.getItem('auth_token') || '';
  }
}
```

### Paso 2: Hook sin cambios

```typescript
// ✅ Hook no necesita cambios!
export function useAdoptionMetrics() {
  // Sigue funcionando igual
  const dashboardData = await AdoptionService.getDashboardData();
}
```

### Paso 3: Componentes sin cambios

```typescript
// ✅ Componentes no necesitan cambios!
export function Dashboard() {
  const { data, loading, error } = useAdoptionMetrics();
  // Sigue funcionando igual
}
```

---

## 📝 Conclusión

Estos ejemplos demuestran cómo la refactorización mejoró:

1. ✅ **Separación de responsabilidades**: Cada pieza tiene un propósito claro
2. ✅ **Reutilización**: Componentes y hooks reutilizables
3. ✅ **Mantenibilidad**: Código más fácil de entender y modificar
4. ✅ **Testabilidad**: Fácil de testear cada parte independientemente
5. ✅ **Escalabilidad**: Fácil agregar nuevas features sin romper lo existente
6. ✅ **TypeScript**: Tipos completos para seguridad y autocomplete

El código pasó de ser generado automáticamente a código profesional listo para producción.
