# 🚀 AI Tools Dashboard

Dashboard profesional para visualizar y analizar métricas de adopción de herramientas de IA en organizaciones. Desarrollado con React, TypeScript y las mejores prácticas de la industria.

![React](https://img.shields.io/badge/React-18.3-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?logo=tailwind-css)

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Demo](#-demo)
- [Stack Tecnológico](#-stack-tecnológico)
- [Inicio Rápido](#-inicio-rápido)
- [Estructura del Proyecto](#️-estructura-del-proyecto)
- [Arquitectura](#-arquitectura)
- [Funcionalidades](#-funcionalidades)
- [Integración con Backend](#-integración-con-backend)
- [Internacionalización](#-internacionalización)
- [Responsive Design](#-responsive-design)
- [Mejores Prácticas](#-mejores-prácticas)
- [Scripts Disponibles](#-scripts-disponibles)
- [Documentación Adicional](#-documentación-adicional)

## ✨ Características

### Visualizaciones Interactivas
- 📊 **Gráficos de Tendencias**: Evolución temporal de adopción de herramientas
- 📈 **Comparación de Herramientas**: Análisis comparativo de uso y engagement
- 🎯 **KPIs Dinámicos**: Métricas clave con indicadores de cambio
- 📉 **Análisis por Categoría**: Distribución de uso entre General Tools y Coding Tools

### Experiencia de Usuario
- 🎨 **Diseño Mercado Libre**: Interfaz siguiendo las guías de diseño de ML
- 🌐 **Multiidioma**: Soporte completo para Español, Inglés y Portugués
- 📱 **Responsive**: Optimizado para desktop, tablet y mobile
- ⚡ **Estados de UI**: Loading skeletons, error states y empty states
- 🔄 **Retry Logic**: Reintentos automáticos en caso de errores

### Arquitectura Profesional
- 🏗️ **Separación de Responsabilidades**: Arquitectura en capas clara
- 🎣 **Custom Hooks**: Lógica de negocio reutilizable
- 🔌 **Service Layer**: Abstracción de acceso a datos
- 📦 **Componentes Modulares**: Componentes pequeños y enfocados
- 🔒 **Type Safety**: TypeScript en toda la aplicación
- 🌐 **API Integration**: Integración con backend usando json-server

## 🎥 Demo

### Página de Resumen Ejecutivo
Vista general con métricas clave de adopción del equipo.

### Dashboard de Análisis
Visualizaciones detalladas de tendencias y comparaciones de herramientas.

### Configuración
Panel de configuración con selección preferencias.

## 🛠️ Stack Tecnológico

### Core
- **React 18.3** - Biblioteca UI con hooks modernos
- **TypeScript 5.x** - Tipado estático para mayor seguridad
- **Vite 6.x** - Build tool ultrarrápido
- **React Router 7** - Navegación declarativa

### UI & Styling
- **Tailwind CSS 4.x** - Framework utility-first
- **Radix UI** - Componentes accesibles y sin estilos
- **Lucide React** - Iconos modernos y consistentes
- **Recharts 2.15** - Librería de gráficos declarativa

### State Management & Data
- **React Hooks** - useState, useEffect, useCallback, useContext
- **Custom Hooks** - Lógica de negocio encapsulada
- **json-server** - Mock API para desarrollo

### Developer Experience
- **ESLint** - Linting de código
- **PostCSS** - Procesamiento de CSS
- **Vite HMR** - Hot Module Replacement

## 🚀 Inicio Rápido

### Prerrequisitos

```bash
Node.js >= 18.x
npm >= 9.x
```

### Instalación

```bash
# Clonar el repositorio
git clone git@github.com:vanesa1102/ai-tools-dashboard.git

# Instalar dependencias
npm install
```

### Desarrollo

#### Frontend + Backend (con API)

```bash
# Iniciar todo junto (recomendado)
npm run dev:all

# O en terminales separadas:
# Terminal 1 - Backend
npm run dev:api

# Terminal 2 - Frontend
npm run dev
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:3001`

### Build para Producción

```bash
# Generar build optimizado
npm run build

# Preview del build
npm run preview
```

Los archivos optimizados se generarán en el directorio `dist/`

## 🏗️ Estructura del Proyecto

```
ai-tools-dashboard/
├── src/
│   ├── app/                      # Aplicación principal
│   │   ├── components/           # Componentes organizados por dominio
│   │   │   ├── charts/          # Gráficos y visualizaciones
│   │   │   │   ├── AdoptionTrendChart.tsx
│   │   │   │   ├── CategoryUsageChart.tsx
│   │   │   │   ├── CodingToolsEvolutionChart.tsx
│   │   │   │   ├── GeneralToolsEvolutionChart.tsx
│   │   │   │   ├── ToolComparisonChart.tsx
│   │   │   │   └── index.ts
│   │   │   ├── executive/       # Resumen ejecutivo
│   │   │   │   ├── ExecutiveSummary.tsx
│   │   │   │   └── index.ts
│   │   │   ├── kpi/             # Tarjetas de KPIs
│   │   │   │   ├── KPICard.tsx
│   │   │   │   ├── KPISection.tsx
│   │   │   │   ├── KPISectionSkeleton.tsx
│   │   │   │   └── index.ts
│   │   │   ├── layout/          # Componentes de layout
│   │   │   │   ├── DashboardLayout.tsx
│   │   │   │   ├── ErrorState.tsx
│   │   │   │   ├── LoadingState.tsx
│   │   │   │   ├── EmptyState.tsx
│   │   │   │   └── ResumenSkeleton.tsx
│   │   │   ├── stats/           # Tarjetas de estadísticas
│   │   │   │   ├── StatsCard.tsx
│   │   │   │   └── index.ts
│   │   │   ├── ui/              # Componentes base (shadcn/ui)
│   │   │   │   ├── card.tsx
│   │   │   │   ├── IconBox.tsx
│   │   │   │   ├── OptionButton.tsx
│   │   │   │   └── utils.ts
│   │   │   └── MercadoLibreHeader.tsx
│   │   ├── pages/               # Páginas de la aplicación
│   │   │   ├── Dashboard.tsx    # Dashboard principal con gráficos
│   │   │   ├── Resumen.tsx      # Resumen ejecutivo con API
│   │   │   ├── Configuracion.tsx # Configuración de período e idioma
│   │   │   ├── HerramientasIA.tsx # Listado de herramientas
│   │   │   └── Analisis.tsx     # Análisis detallado
│   │   ├── App.tsx              # Componente raíz
│   │   ├── Root.tsx             # Layout principal con header
│   │   └── routes.tsx           # Configuración de rutas
│   ├── contexts/                # Contextos de React
│   │   ├── LanguageContext.tsx  # Contexto de idioma (ES/EN)
│   │   ├── PeriodContext.tsx    # Contexto de período (30d/90d/6m)
│   │   └── ThemeContext.tsx     # Contexto de tema (light/dark)
│   ├── hooks/                   # Custom hooks
│   │   ├── useAdoptionTrend.ts  # Hook para tendencias de adopción
│   │   ├── useIntersectionObserver.ts # Hook para lazy loading
│   │   ├── useKPIs.ts           # Hook para KPIs generales
│   │   ├── useResumenData.ts    # Hook para datos de resumen
│   │   ├── useStaticCharts.ts   # Hook para gráficos estáticos
│   │   └── useToolsEvolution.ts # Hook para evolución de herramientas
│   ├── i18n/                    # Internacionalización
│   │   └── translations.ts      # Traducciones ES/EN completas
│   ├── services/                # Capa de servicios
│   │   ├── adoptionService.ts   # Servicio de datos con fallback
│   │   └── httpClient.ts        # Cliente HTTP con retry logic
│   ├── types/                   # Definiciones TypeScript
│   │   └── index.ts             # Tipos de datos completos
│   ├── utils/                   # Utilidades
│   │   ├── constants.ts         # Constantes de la aplicación
│   │   └── format.ts            # Funciones de formato
│   ├── styles/                  # Estilos globales
│   │   ├── fonts.css            # Fuentes personalizadas
│   │   ├── index.css            # Estilos principales
│   │   ├── tailwind.css         # Configuración Tailwind
│   │   └── theme.css            # Variables de tema
│   ├── assets/                  # Recursos estáticos
│   │   └── logo_large_plus@2x.webp
│   ├── main.tsx                 # Punto de entrada
│   └── vite-env.d.ts            # Tipos de Vite
├── guidelines/                  # Guías del proyecto
│   └── Guidelines.md            # Guías de desarrollo
├── dist/                        # Build de producción (generado)
├── db.json                      # Base de datos json-server
├── .env                         # Variables de entorno
├── .gitignore                   # Archivos ignorados por Git
├── package.json                 # Dependencias y scripts
├── package-lock.json            # Lock de dependencias
├── tsconfig.json                # Configuración TypeScript base
├── tsconfig.app.json            # Configuración TypeScript app
├── tsconfig.node.json           # Configuración TypeScript node
├── vite.config.ts               # Configuración Vite
├── postcss.config.mjs           # Configuración PostCSS
├── index.html                   # HTML principal
├── README.md                    # Este archivo
├── DESIGN_DECISIONS.md          # Decisiones de diseño
├── BACKEND_INTEGRATION.md       # Guía de integración backend
├── PROJECT_SUMMARY.md           # Resumen del proyecto
├── QUICK_START_API.md           # Guía rápida de API
├── CODE_EXAMPLES.md             # Ejemplos de código
├── ATTRIBUTIONS.md              # Atribuciones
├── REFACTORING_REPORT.md        # Reporte de refactorización
└── TRANSFORMATION_SUMMARY.md    # Resumen de transformación
```

## 🏛️ Arquitectura

### Flujo de Datos

```
┌─────────────────────┐
│   UI Components     │  ← Presentación (páginas y componentes)
│   (Pages/Components)│
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│   Custom Hooks      │  ← Manejo de estado y lógica
│   (useAdoption...)  │     (loading, error, data)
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
│   API / Mock Data   │  ← Fuente de datos
│   (json-server)     │     (db.json)
└─────────────────────┘
```

### Patrones Implementados

#### 1. Container/Presentational Pattern
- **Container**: Páginas que manejan lógica y estado
- **Presentational**: Componentes que solo renderizan UI

#### 2. Custom Hooks Pattern
- Encapsula lógica de negocio reutilizable
- Manejo consistente de estados
- Fácil de testear

#### 3. Service Layer Pattern
- Abstracción de acceso a datos
- Punto único de verdad para lógica de negocio
- Facilita migración a API real

#### 4. Composition Pattern
- Componentes pequeños que se componen
- Alta reutilización
- Fácil mantenimiento

## 🎯 Funcionalidades

### 1. Resumen Ejecutivo

**Ruta:** `/` (página principal)

**Características:**
- Métricas clave del equipo (tamaño, usuarios activos, tasa de adopción)
- Distribución de usuarios por frecuencia de uso
- Tabla resumen de todas las herramientas
- Indicadores de cambio (positivo/negativo)
- Integración con API real

**Componentes:**
- `ExecutiveSummary.tsx` - Resumen con métricas principales
- `KPICard.tsx` - Tarjetas de métricas individuales
- `StatsCard.tsx` - Tarjetas de estadísticas

### 2. Dashboard de Análisis

**Ruta:** `/dashboard`

**Características:**
- Gráfico de tendencias de adopción por herramienta
- Comparación de herramientas (usuarios vs engagement)
- Evolución de Coding Tools (por frecuencia de uso)
- Evolución de General Tools (por frecuencia de uso)
- Filtros por período (30 días, 90 días, 6 meses)

**Componentes:**
- `AdoptionTrendChart.tsx` - Gráfico de líneas con tendencias
- `ToolComparisonChart.tsx` - Gráfico de barras comparativo
- `CodingToolsEvolutionChart.tsx` - Evolución de herramientas de código
- `GeneralToolsEvolutionChart.tsx` - Evolución de herramientas generales

### 3. Configuración

**Ruta:** `/configuracion`

**Características:**
- Selección de período de análisis
- Cambio de idioma (ES/EN)
- Preferencias de visualización

**Componentes:**
- `OptionButton.tsx` - Botones de selección
- Context API para estado global

## 🔌 Integración con Backend

### json-server (Desarrollo)

El proyecto incluye un mock API usando json-server para desarrollo.

**Endpoints disponibles:**

```bash
GET /executive-summary    # Resumen ejecutivo
GET /tools-summary        # Resumen de herramientas
GET /kpis                 # KPIs generales
GET /adoption-trend-30days    # Tendencias 30 días
GET /adoption-trend-90days    # Tendencias 90 días
GET /adoption-trend-6months   # Tendencias 6 meses
GET /tool-comparison      # Comparación de herramientas
GET /category-usage       # Uso por categoría
```

### HTTP Client

**Características implementadas:**

✅ **Retry Logic**: 3 reintentos automáticos en errores 5xx, 408, 429  
✅ **Timeout Handling**: 10 segundos por defecto  
✅ **Error Transformation**: Errores tipados y descriptivos  
✅ **Type Safety**: Respuestas completamente tipadas  
✅ **Error States**: Manejo de errores con UI de retry  

**Ejemplo de uso:**

```typescript
// En el servicio
static async getExecutiveSummary(): Promise<ExecutiveSummaryData> {
  try {
    const data = await httpClient.get<ExecutiveSummaryData>('/executive-summary');
    return data;
  } catch (error) {
    // Fallback a datos mock
    return mockData.executiveSummary;
  }
}

// En el componente
const { data, loading, error, refetch } = useExecutiveSummary();
```

### Migración a API Real

Para conectar con una API real, solo necesitas:

1. Actualizar `.env`:
```env
VITE_API_URL=https://api.tu-dominio.com
```

2. Modificar `src/services/adoptionService.ts` si es necesario ajustar transformaciones de datos

Los componentes y hooks no requieren cambios.

## 🌐 Internacionalización

### Idiomas Soportados

- 🇪🇸 Español (por defecto)
- 🇬🇧 Inglés

### Uso

```typescript
// En cualquier componente
import { useTranslation } from '@/hooks/useTranslation';

function MyComponent() {
  const { t } = useTranslation();
  
  return <h1>{t('dashboard.title')}</h1>;
}
```

### Cambiar Idioma

```typescript
import { useLanguage } from '@/contexts/LanguageContext';

function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  
  return (
    <button onClick={() => setLanguage('en')}>
      English
    </button>
  );
}
```

### Agregar Nuevas Traducciones

Edita `src/i18n/translations.ts`:

```typescript
export const translations = {
  es: {
    myNewKey: 'Mi nuevo texto'
  },
  en: {
    myNewKey: 'My new text'
  }
};
```

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile First */
sm: 640px   /* Tablet */
md: 768px   /* Tablet grande */
lg: 1024px  /* Desktop */
xl: 1280px  /* Desktop grande */
2xl: 1536px /* Desktop extra grande */
```

### Estrategia

- **Mobile (< 640px)**: Todo apilado verticalmente, 1 columna
- **Tablet (640px - 1024px)**: Grid 2 columnas, KPIs en 2x2
- **Desktop (> 1024px)**: Grid 4 columnas, KPIs en fila

### Ejemplo

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Se adapta automáticamente */}
</div>
```

## ✅ Mejores Prácticas

### TypeScript

✅ Tipos explícitos para todas las funciones  
✅ Interfaces para estructuras de datos  
✅ Enums para valores constantes  
✅ Generics para componentes reutilizables  
✅ Strict mode habilitado  

### React

✅ Componentes funcionales con hooks  
✅ Separación container/presentational  
✅ Props destructuring  
✅ Memoización cuando es necesario  
✅ Custom hooks para lógica reutilizable  

### Arquitectura

✅ Separación de responsabilidades clara  
✅ Service layer para lógica de negocio  
✅ Custom hooks para estado  
✅ Componentes pequeños (< 100 líneas)  
✅ Funciones pequeñas (< 20 líneas)  

### Performance

✅ Code splitting con React.lazy  
✅ Memoización de cálculos costosos  
✅ Debounce en inputs  
✅ Lazy loading de imágenes  
✅ Bundle size optimizado  

### Accesibilidad

✅ Componentes Radix UI (accesibles por defecto)  
✅ Atributos ARIA cuando es necesario  
✅ Navegación por teclado  
✅ Contraste de colores adecuado  
✅ Textos alternativos en imágenes  

## 📜 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Inicia frontend en modo desarrollo
npm run dev:api          # Inicia json-server (API mock)
npm run dev:all          # Inicia frontend + API juntos

# Build
npm run build            # Genera build de producción
npm run preview          # Preview del build de producción

# Linting
npm run lint             # Ejecuta ESLint
```

## 📚 Documentación Adicional

- **[DESIGN_DECISIONS.md](./DESIGN_DECISIONS.md)** - Decisiones técnicas y de arquitectura
- **[BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md)** - Guía detallada de integración con backend
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Resumen ejecutivo del proyecto
- **[QUICK_START_API.md](./QUICK_START_API.md)** - Guía rápida para usar la API
- **[CODE_EXAMPLES.md](./CODE_EXAMPLES.md)** - Ejemplos de código y patrones

## 🎨 Diseño

El dashboard sigue las guías de diseño de Mercado Libre:

- **Colores**: Paleta de ML (amarillo #FFE600, azul #3483FA)
- **Tipografía**: Proxima Nova (fallback: system fonts)
- **Espaciado**: Sistema de 4px base
- **Componentes**: Basados en Radix UI
- **Iconos**: Lucide React

## 🔮 Roadmap

### Próximas Funcionalidades

- [ ] Exportación de datos (CSV, PDF)
- [ ] Filtros avanzados (por equipo, departamento)
- [ ] Comparación entre períodos
- [ ] Alertas y notificaciones
- [ ] Dashboard personalizable
- [ ] Modo oscuro
- [ ] Tests unitarios y de integración
- [ ] Storybook para componentes
- [ ] Animaciones con Framer Motion

### Mejoras Técnicas

- [ ] React Query para server state
- [ ] Zod para validación de datos
- [ ] Vitest para testing
- [ ] MSW para mock de API en tests
- [ ] Playwright para E2E tests
- [ ] CI/CD pipeline
- [ ] Docker containerization
- [ ] Monitoreo y analytics

## 🤝 Contribución

Este proyecto fue desarrollado como parte de una prueba técnica. Si deseas contribuir:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto fue desarrollado como parte de un desafío técnico de frontend.

## 👤 Autor

Desarrollado con ❤️ como parte de una prueba técnica

---

## 🚨 Troubleshooting

### La API no responde

```bash
# Verifica que json-server esté corriendo
npm run dev:api

# Verifica el puerto en .env
cat .env
```

### Errores de TypeScript

```bash
# Limpia y reinstala dependencias
rm -rf node_modules package-lock.json
npm install
```

### Build falla

```bash
# Verifica que no haya errores de linting
npm run lint

# Limpia cache de Vite
rm -rf dist .vite
npm run build
```

### Hot reload no funciona

```bash
# Reinicia el servidor de desarrollo
# Ctrl+C y luego:
npm run dev
```

## 📞 Soporte

Para preguntas o problemas:

1. Revisa la [documentación adicional](#-documentación-adicional)
2. Busca en los issues existentes
3. Crea un nuevo issue con detalles del problema

---

**Desarrollado con React + TypeScript + Vite + Tailwind CSS**
