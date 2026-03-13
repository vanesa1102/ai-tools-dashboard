# 🚀 Quick Start - API con json-server

## Inicio Rápido

### Opción 1: Todo junto (Recomendado)

```bash
npm run dev:all
```

Esto inicia:
- json-server en `http://localhost:3001`
- Frontend en `http://localhost:5173`

### Opción 2: Por separado

```bash
# Terminal 1: Backend
npm run dev:api

# Terminal 2: Frontend
npm run dev
```

## ✅ Verificar que Funciona

1. Abre `http://localhost:5173`
2. Ve a la sección "Resumen"
3. Abre la consola del navegador (F12)
4. Deberías ver:
   ```
   📡 Fetching executive summary from API...
   ✅ Executive summary fetched successfully
   📡 Fetching tools summary from API...
   ✅ Tools summary fetched successfully
   ```

## 🔍 Endpoints Disponibles

### GET /executive-summary
```bash
curl http://localhost:3001/executive-summary
```

### GET /tools-summary
```bash
curl http://localhost:3001/tools-summary
```

## 🧪 Probar Fallback

1. Detén json-server (Ctrl+C en la terminal del API)
2. Recarga la página de Resumen
3. Verás en consola:
   ```
   ⚠️ API unavailable, using mock data
   ```
4. La página seguirá funcionando con datos mock

## 📝 Archivos Clave

- `db.json` - Base de datos de json-server
- `.env` - Configuración de la URL del API
- `src/services/httpClient.ts` - Cliente HTTP con retry logic
- `src/services/adoptionService.ts` - Servicio con fallback
- `src/hooks/useExecutiveSummary.ts` - Hook para resumen ejecutivo
- `src/hooks/useToolsSummary.ts` - Hook para herramientas
- `src/app/pages/Resumen.tsx` - Página que consume la API

## 🎯 Mejores Prácticas Implementadas

✅ Retry logic (3 reintentos automáticos)  
✅ Timeout handling (10 segundos)  
✅ Error transformation (errores tipados)  
✅ Fallback a datos mock  
✅ Custom hooks para separación de concerns  
✅ Type safety con TypeScript  
✅ Logs descriptivos en consola  

## 📚 Documentación Completa

Ver `BACKEND_INTEGRATION.md` para documentación detallada.
