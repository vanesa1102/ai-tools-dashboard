# AI Tools Dashboard

Dashboard profesional para visualizar métricas de adopción de herramientas de IA en organizaciones. Desarrollado con React, TypeScript y Recharts.

## 🚀 Características

- **KPI Cards**: Visualización de métricas clave (usuarios activos, tasa de adopción, engagement)
- **Gráficos Interactivos**: Tendencias de adopción, comparación de herramientas y uso por categoría
- **Responsive Design**: Optimizado para desktop, tablet y mobile
- **Estados de UI**: Loading, error y empty states
- **Arquitectura Escalable**: Separación clara de responsabilidades

## 📦 Stack Tecnológico

- **React 18.3** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Recharts** - Librería de gráficos
- **Tailwind CSS** - Framework de estilos
- **React Router** - Navegación
- **Radix UI** - Componentes accesibles

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── charts/          # Componentes de visualización
│   │   │   ├── AdoptionTrendChart.tsx
│   │   │   ├── ToolComparisonChart.tsx
│   │   │   └── CategoryUsageChart.tsx
│   │   ├── kpi/             # Componentes de KPIs
│   │   │   ├── KPICard.tsx
│   │   │   └── KPISection.tsx
│   │   ├── layout/          # Componentes de layout
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── LoadingState.tsx
│   │   │   ├── ErrorState.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── stats/           # Componentes de estadísticas
│   │   │   └── StatsCard.tsx
│   │   └── ui/              # Componentes base (shadcn/ui)
│   ├── pages/               # Páginas de la aplicación
│   │   └── Dashboard.tsx
│   ├── App.tsx
│   ├── Root.tsx
│   └── routes.tsx
├── hooks/                   # Custom hooks
│   └── useAdoptionMetrics.ts
├── services/                # Capa de servicios
│   └── adoptionService.ts
├── types/                   # Definiciones TypeScript
│   └── index.ts
├── mock/                    # Datos mock
│   └── dashboardData.json
└── styles/
    └── index.css
```

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Build para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en el directorio `dist/`

## 📊 Arquitectura

### Custom Hooks

**useAdoptionMetrics**: Hook principal que maneja el estado de los datos del dashboard
- Carga datos desde el servicio
- Maneja estados de loading, error y datos
- Proporciona función de refetch

### Servicios

**AdoptionService**: Capa de abstracción para manejo de datos
- Simula llamadas a API
- Centraliza la lógica de datos
- Facilita el cambio a API real

### Tipos TypeScript

Modelos de datos bien definidos:
- `DashboardData`: Estructura completa del dashboard
- `KPIMetrics`: Métricas clave
- `AdoptionRecord`: Registro de adopción mensual
- `ToolUsage`: Uso de herramientas
- `CategoryUsage`: Uso por categoría

## 🎨 Responsive Design

- **Desktop (lg)**: 4 KPI cards en fila, gráficos en grid 2 columnas
- **Tablet (sm)**: KPI cards en grid 2x2, gráficos apilados
- **Mobile**: Todo apilado verticalmente

## 🔄 Estados de UI

- **Loading**: Spinner animado mientras cargan los datos
- **Error**: Mensaje de error con botón de retry
- **Empty**: Mensaje cuando no hay datos disponibles
- **Success**: Dashboard completo con todas las visualizaciones

## 🎯 Próximos Pasos

- [ ] Integrar con API real
- [ ] Agregar filtros de fecha
- [ ] Implementar exportación de datos
- [ ] Agregar más visualizaciones
- [ ] Tests unitarios y de integración
- [ ] Modo oscuro

## 📝 Licencia

Este proyecto fue desarrollado como parte de un desafío técnico de frontend.

## 👥 Contribución

Para contribuir al proyecto:
1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request
