# 🧪 Testing Guide - AI Tools Dashboard

## Stack de Testing

- **Vitest** - Framework de testing rápido y compatible con Vite
- **React Testing Library** - Testing de componentes React
- **@testing-library/jest-dom** - Matchers adicionales para assertions
- **jsdom** - Entorno DOM para Node.js

## 📁 Estructura de Tests

```
src/
├── test/
│   ├── setup.ts              # Configuración global de tests
│   └── test-utils.tsx        # Utilidades y custom render
├── hooks/
│   └── __tests__/
│       └── useResumenData.test.ts
├── services/
│   └── __tests__/
│       └── adoptionService.test.ts
├── contexts/
│   └── __tests__/
│       └── LanguageContext.test.tsx
└── app/
    ├── components/
    │   ├── kpi/__tests__/
    │   │   └── KPICard.test.tsx
    │   └── stats/__tests__/
    │       └── StatsCard.test.tsx
    └── pages/
        └── __tests__/
            └── Resumen.test.tsx
```

## 🚀 Comandos Disponibles

```bash
# Ejecutar tests en modo watch (recomendado para desarrollo)
npm test

# Ejecutar tests una sola vez
npm run test:run

# Ejecutar tests con UI interactiva
npm run test:ui

# Ejecutar tests con coverage
npm run test:coverage
```

## 📝 Tipos de Tests

### 1. Tests de Componentes

Testean componentes individuales de forma aislada.

**Ejemplo: KPICard.test.tsx**
```typescript
import { render, screen } from '../../../../test/test-utils';
import { KPICard } from '../KPICard';

it('renders title and value correctly', () => {
  render(
    <KPICard
      title="Total Users"
      value="150"
      icon={TrendingUp}
    />
  );

  expect(screen.getByText('Total Users')).toBeInTheDocument();
  expect(screen.getByText('150')).toBeInTheDocument();
});
```

### 2. Tests de Hooks

Testean custom hooks usando `renderHook`.

**Ejemplo: useResumenData.test.ts**
```typescript
import { renderHook, waitFor } from '@testing-library/react';
import { useResumenData } from '../useResumenData';

it('should load data successfully', async () => {
  const { result } = renderHook(() => useResumenData());

  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });

  expect(result.current.executiveSummary).toBeDefined();
});
```

### 3. Tests de Servicios

Testean la capa de servicios con mocks.

**Ejemplo: adoptionService.test.ts**
```typescript
import { AdoptionService } from '../adoptionService';
import * as httpClient from '../httpClient';

vi.mock('../httpClient');

it('should fetch executive summary', async () => {
  vi.spyOn(httpClient, 'httpClient').mockResolvedValue(mockData);
  
  const result = await AdoptionService.getExecutiveSummary();
  
  expect(result).toEqual(mockData);
});
```

### 4. Tests de Contextos

Testean React Context y providers.

**Ejemplo: LanguageContext.test.tsx**
```typescript
import { renderHook, act } from '@testing-library/react';
import { LanguageProvider, useLanguage } from '../LanguageContext';

it('should change language', () => {
  const { result } = renderHook(() => useLanguage(), {
    wrapper: LanguageProvider,
  });

  act(() => {
    result.current.setLanguage('en');
  });

  expect(result.current.language).toBe('en');
});
```

### 5. Tests de Integración

Testean páginas completas con múltiples componentes.

**Ejemplo: Resumen.test.tsx**
```typescript
import { render, screen, waitFor } from '../../../../test/test-utils';
import { Resumen } from '../Resumen';

it('renders executive summary and tools', async () => {
  render(<Resumen />);

  await waitFor(() => {
    expect(screen.getByText('Herramientas de Código')).toBeInTheDocument();
  });
});
```

## 🛠️ Utilidades de Testing

### Custom Render

El archivo `test-utils.tsx` proporciona un `render` personalizado que incluye todos los providers necesarios:

```typescript
import { render, screen } from '../test/test-utils';

// Automáticamente envuelve con:
// - BrowserRouter
// - LanguageProvider
// - PeriodProvider
```

### Mocking

#### Mock de Módulos
```typescript
vi.mock('../services/adoptionService');
```

#### Mock de Funciones
```typescript
const mockFn = vi.fn();
mockFn.mockReturnValue('value');
mockFn.mockResolvedValue(Promise.resolve('value'));
```

#### Mock de Hooks
```typescript
vi.spyOn(useResumenDataHook, 'useResumenData').mockReturnValue({
  loading: false,
  data: mockData,
  error: null,
});
```

## ✅ Mejores Prácticas

### 1. Queries Recomendadas (en orden de prioridad)

```typescript
// 1. Accesibles para todos (mejor)
screen.getByRole('button', { name: /submit/i })
screen.getByLabelText(/username/i)
screen.getByPlaceholderText(/enter email/i)
screen.getByText(/hello world/i)

// 2. Queries semánticas
screen.getByAltText(/profile picture/i)
screen.getByTitle(/close/i)

// 3. Test IDs (último recurso)
screen.getByTestId('custom-element')
```

### 2. Assertions Comunes

```typescript
// Presencia en el DOM
expect(element).toBeInTheDocument()
expect(element).not.toBeInTheDocument()

// Visibilidad
expect(element).toBeVisible()
expect(element).not.toBeVisible()

// Contenido
expect(element).toHaveTextContent('text')
expect(element).toContainHTML('<span>text</span>')

// Atributos
expect(element).toHaveAttribute('href', '/path')
expect(element).toHaveClass('active')

// Formularios
expect(input).toHaveValue('value')
expect(checkbox).toBeChecked()
expect(button).toBeDisabled()
```

### 3. Async Testing

```typescript
// Esperar a que aparezca un elemento
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})

// Esperar a que desaparezca
await waitFor(() => {
  expect(screen.queryByText('Loading')).not.toBeInTheDocument()
})

// findBy (combina getBy + waitFor)
const element = await screen.findByText('Async content')
```

### 4. User Interactions

```typescript
import { userEvent } from '@testing-library/user-event'

const user = userEvent.setup()

// Click
await user.click(button)

// Type
await user.type(input, 'Hello World')

// Select
await user.selectOptions(select, 'option1')

// Hover
await user.hover(element)
```

## 📊 Coverage

Para ver el coverage de tests:

```bash
npm run test:coverage
```

Esto generará un reporte en `coverage/` con:
- Líneas cubiertas
- Funciones cubiertas
- Branches cubiertas
- Statements cubiertas

### Objetivos de Coverage

- **Componentes**: > 80%
- **Hooks**: > 90%
- **Servicios**: > 85%
- **Utilidades**: > 90%

## 🐛 Debugging Tests

### 1. Ver el DOM renderizado

```typescript
import { render, screen } from '../test/test-utils';

const { debug } = render(<MyComponent />);
debug(); // Imprime el DOM completo
screen.debug(); // Imprime el DOM actual
```

### 2. Ver queries disponibles

```typescript
screen.logTestingPlaygroundURL();
// Abre una URL con todas las queries disponibles
```

### 3. Pausar ejecución

```typescript
import { render, screen } from '../test/test-utils';

test('my test', async () => {
  render(<MyComponent />);
  
  // Pausa aquí para inspeccionar
  await new Promise(resolve => setTimeout(resolve, 100000));
});
```

## 🔧 Configuración

### vitest.config.ts

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});
```

### setup.ts

```typescript
import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';

expect.extend(matchers);

afterEach(() => {
  cleanup();
});
```

## 📚 Recursos

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Library Queries](https://testing-library.com/docs/queries/about)
- [Common Mistakes](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

## 🎯 Próximos Pasos

1. Agregar tests para más componentes
2. Implementar tests E2E con Playwright
3. Configurar CI/CD para ejecutar tests automáticamente
4. Agregar visual regression testing
5. Implementar mutation testing

---

**Happy Testing! 🧪**
