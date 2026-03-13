# 🎬 Guión de Demo - AI Tools Dashboard

## ⏱️ Duración Total: 3-5 minutos

---

## 📋 CHECKLIST PRE-GRABACIÓN

### Preparación Técnica
- [ ] Cerrar pestañas innecesarias del navegador
- [ ] Cerrar aplicaciones en segundo plano
- [ ] Activar "No Molestar" (notificaciones off)
- [ ] Verificar que el micrófono funcione
- [ ] Limpiar escritorio (si se va a mostrar)
- [ ] Zoom del navegador al 100%
- [ ] Modo incógnito o limpiar cookies (para demo limpia)

### Iniciar Aplicación
```bash
# Terminal 1 - Backend (iniciar primero)
cd ai-tools-dashboard
npm run dev:api

# Terminal 2 - Frontend (esperar 2-3 segundos)
npm run dev
```

- [ ] Backend corriendo en http://localhost:3001
- [ ] Frontend corriendo en http://localhost:5173
- [ ] Abrir http://localhost:5173 en el navegador
- [ ] Verificar que los datos cargan correctamente

### Configuración del Navegador
- [ ] Pantalla completa (F11) o maximizar ventana
- [ ] Ocultar bookmarks bar
- [ ] DevTools cerradas
- [ ] Extensiones desactivadas (si es posible)

---

## 🎯 ESTRUCTURA DE LA DEMO

### Introducción (30 segundos)
**[Pantalla: Página de Resumen]**

**Guión:**
> "Hola, les voy a mostrar el AI Tools Dashboard, una aplicación profesional para visualizar y analizar la adopción de herramientas de IA en equipos de desarrollo. Este proyecto está desarrollado con React, TypeScript, y sigue las mejores prácticas de arquitectura frontend."

**Acciones:**
- Mostrar la página de Resumen completa
- Hacer scroll suave de arriba a abajo

---

### Parte 1: Resumen Ejecutivo (45 segundos)
**[Pantalla: Página de Resumen - /]**

**Guión:**
> "Empezamos en la página de Resumen Ejecutivo, que muestra las métricas clave del equipo."

**Acciones y Puntos a Destacar:**

1. **KPIs Principales** (15 seg)
   - Señalar las 4 tarjetas superiores
   - "Aquí vemos el tamaño del equipo, usuarios activos diarios, tasa de adopción, y usuarios sin uso"
   - Hover sobre una tarjeta para mostrar el efecto

2. **Distribución de Usuarios** (15 seg)
   - Scroll a la sección de gráfico de dona
   - "Esta visualización muestra cómo se distribuyen los usuarios según su frecuencia de uso"
   - Hover sobre el gráfico para mostrar tooltips

3. **Tabla de Herramientas** (15 seg)
   - Scroll a la tabla
   - "Y aquí tenemos un resumen detallado de todas las herramientas con sus métricas individuales"
   - Mostrar scroll horizontal si es necesario

---

### Parte 2: Dashboard de Análisis (60 segundos)
**[Pantalla: Navegar a Dashboard - /dashboard]**

**Guión:**
> "Ahora vamos al Dashboard de Análisis, donde podemos ver visualizaciones más detalladas."

**Acciones:**
- Click en "Dashboard" en el menú de navegación

**Puntos a Destacar:**

1. **Gráfico de Tendencias** (20 seg)
   - "Este gráfico de líneas muestra la evolución de adopción de cada herramienta a lo largo del tiempo"
   - Hover sobre las líneas para mostrar tooltips
   - "Podemos ver claramente qué herramientas están creciendo y cuáles están estancadas"

2. **Comparación de Herramientas** (20 seg)
   - Scroll al gráfico de barras
   - "Aquí comparamos el número de usuarios activos por herramienta"
   - "Las barras están coloreadas por categoría: azul para Coding Tools y verde para General Tools"

3. **Evolución por Categoría** (20 seg)
   - Scroll a los gráficos de área apilada
   - "Estos gráficos muestran la evolución de uso por categoría"
   - "A la izquierda las Coding Tools como Windsurf y Cursor"
   - "A la derecha las General Tools como ChatGPT y Gemini"
   - Hover sobre un área para mostrar tooltip

---

### Parte 3: Configuración e Internacionalización (45 segundos)
**[Pantalla: Navegar a Configuración - /configuracion]**

**Guión:**
> "Una característica importante es la configuración flexible."

**Acciones:**

1. **Cambio de Período** (15 seg)
   - "Podemos cambiar el período de análisis"
   - Click en "90 días" o "6 meses"
   - "Esto actualiza todos los gráficos automáticamente"

2. **Cambio de Idioma** (20 seg)
   - "La aplicación soporta múltiples idiomas"
   - Click en "English"
   - Esperar 1-2 segundos para que se actualice
   - "Toda la interfaz se traduce instantáneamente"
   - Click en "Português" (opcional)
   - Volver a "Español"

3. **Navegación Rápida** (10 seg)
   - Click en "Dashboard" para volver
   - "Los cambios de configuración persisten mientras navegamos"

---

### Parte 4: Responsive Design (30 segundos)
**[Pantalla: Dashboard]**

**Guión:**
> "El diseño es completamente responsive."

**Acciones:**
1. Abrir DevTools (F12)
2. Activar modo responsive (Ctrl/Cmd + Shift + M)
3. Cambiar a vista tablet (768px)
   - "En tablet, los KPIs se reorganizan en grid 2x2"
4. Cambiar a vista mobile (375px)
   - "En mobile, todo se apila verticalmente para mejor legibilidad"
5. Volver a desktop
6. Cerrar DevTools

---

### Parte 5: Arquitectura y Código (30 segundos)
**[Pantalla: Editor de código - opcional]**

**Guión:**
> "Rápidamente les muestro la arquitectura del proyecto."

**Acciones:**
1. Abrir VS Code o tu editor
2. Mostrar estructura de carpetas (src/)
   - "Componentes organizados por dominio"
   - "Custom hooks para lógica de negocio"
   - "Capa de servicios para integración con API"
   - "Sistema de internacionalización completo"

**Alternativa (si no quieres mostrar código):**
- Volver al navegador
- Abrir Network tab en DevTools
- Refrescar página
- "Aquí pueden ver las llamadas a la API real con json-server"

---

### Cierre (20 segundos)
**[Pantalla: Dashboard completo]**

**Guión:**
> "En resumen, este dashboard demuestra:
> - Arquitectura profesional con separación de responsabilidades
> - Integración con API real usando json-server
> - Internacionalización completa en 3 idiomas
> - Diseño responsive para todos los dispositivos
> - Visualizaciones interactivas con Recharts
> - Y está completamente tipado con TypeScript
> 
> Gracias por su atención."

**Acción Final:**
- Hacer un último scroll suave por la página
- Fade out o cortar

---

## 🎨 TIPS DE GRABACIÓN

### Audio
- Habla claro y a ritmo moderado
- Evita muletillas ("ehh", "umm")
- Pausa 1-2 segundos entre secciones
- Si te equivocas, pausa 3 segundos y repite desde el inicio de esa sección

### Video
- Movimientos de mouse suaves y deliberados
- No muevas el mouse mientras hablas (puede distraer)
- Usa scroll suave, no rápido
- Pausa 1 segundo después de cada click para que se vea la transición

### Timing
- No te apures, mejor 5 minutos bien explicados que 3 minutos apresurados
- Si una sección toma más tiempo, está bien
- Puedes editar después para acortar pausas

### Errores Comunes a Evitar
- ❌ Hablar demasiado rápido
- ❌ Hacer clicks múltiples rápidos
- ❌ Scroll muy rápido
- ❌ No mostrar los tooltips/hover effects
- ❌ Olvidar mencionar tecnologías clave
- ❌ No mostrar responsive

---

## 📝 GUIÓN ALTERNATIVO CORTO (2 minutos)

Si necesitas una versión más corta:

1. **Intro** (15 seg): Presentación + página de Resumen
2. **Dashboard** (45 seg): Gráficos principales + hover effects
3. **Configuración** (30 seg): Cambio de idioma + período
4. **Responsive** (20 seg): Mobile/tablet/desktop
5. **Cierre** (10 seg): Resumen de tecnologías

---

## 🎬 SOFTWARE DE GRABACIÓN RECOMENDADO

### macOS
- **QuickTime Player** (gratis, incluido)
- **OBS Studio** (gratis, profesional)
- **Loom** (gratis para videos cortos)
- **ScreenFlow** (pago, muy profesional)

### Windows
- **OBS Studio** (gratis, profesional)
- **Xbox Game Bar** (gratis, incluido en Windows 10/11)
- **Loom** (gratis para videos cortos)
- **Camtasia** (pago, muy profesional)

### Configuración Recomendada
- Resolución: 1920x1080 (Full HD)
- FPS: 30 o 60
- Formato: MP4 (H.264)
- Audio: 44.1kHz o 48kHz

---

## ✅ POST-GRABACIÓN

### Edición Básica (opcional)
- Cortar inicio/final si es necesario
- Eliminar pausas largas
- Agregar título al inicio (5 segundos)
- Agregar créditos al final (3 segundos)

### Exportación
- Formato: MP4
- Codec: H.264
- Resolución: 1920x1080
- Bitrate: 5-10 Mbps

### Compartir
- YouTube (público/no listado)
- Vimeo
- Google Drive
- Loom

---

## 🎯 PUNTOS CLAVE A MENCIONAR

Asegúrate de mencionar:
- ✅ React + TypeScript
- ✅ Arquitectura en capas
- ✅ Integración con API (json-server)
- ✅ Internacionalización (3 idiomas)
- ✅ Responsive design
- ✅ Recharts para visualizaciones
- ✅ Custom hooks
- ✅ Service layer
- ✅ Tailwind CSS

---

## 💡 VARIACIONES

### Demo Técnica (para desarrolladores)
- Mostrar más código
- Explicar arquitectura en detalle
- Mostrar Network tab
- Explicar decisiones técnicas

### Demo de Negocio (para stakeholders)
- Enfocarse en funcionalidades
- Menos detalles técnicos
- Más en UX/UI
- Casos de uso reales

### Demo Rápida (1 minuto)
- Solo Resumen + Dashboard
- Sin responsive
- Sin configuración
- Directo al punto

---

¡Buena suerte con tu grabación! 🎬
