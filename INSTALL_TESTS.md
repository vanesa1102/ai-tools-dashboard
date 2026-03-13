# 📦 Instalación de Tests - Guía Rápida

## 1. Instalar Dependencias

```bash
npm install --save-dev vitest @vitest/ui jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @types/node
```

## 2. Verificar Instalación

Los siguientes archivos ya están creados:
- ✅ `vitest.config.ts` - Configuración de Vitest
- ✅ `src/test/setup.ts` - Setup global
- ✅ `src/test/test-utils.tsx` - Utilidades de testing
- ✅ Tests en `__tests__/` folders

## 3. Ejecutar Tests

```bash
# Modo watch (desarrollo)
npm test

# Una sola vez
npm run test:run

# Con UI
npm run test:ui

# Con coverage
npm run test:coverage
```

## 4. Ver Resultados

Los tests deberían pasar todos. Si hay errores, verifica que:
- Las dependencias estén instaladas
- El servidor de desarrollo no esté corriendo en el mismo puerto
- Los archivos de configuración estén en su lugar

## 📚 Documentación

Ver `TESTING.md` para guía completa de testing.
