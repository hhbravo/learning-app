# 🔧 Guía de Solución de Problemas

## Error: "Expected corresponding JSX closing tag"

### ✅ SOLUCIONADO en esta versión

**Problema anterior:** Quedaron restos de código del viejo modal de Modo Enfoque que causaban errores de sintaxis JSX.

**Solución aplicada:**
- Limpiado código duplicado
- Estructura correcta de divs
- Modales (position: fixed) fuera del contenedor principal
- Contenido principal dentro de wrapper con padding

### Estructura Correcta del JSX:

```jsx
return (
  <div className="min-h-screen">
    {/* Timer flotante (fixed) */}
    {focusMode && <FocusModeHeader />}
    
    {/* Modals (fixed) - fuera del contenedor principal */}
    {showFlashcards && <FlashcardsModal />}
    {showReminderModal && <ReminderModal />}
    {showQuiz && <QuizModal />}
    
    {/* Contenido principal con padding cuando focus mode activo */}
    <div className={focusMode ? 'pt-24' : ''}>
      <div className="max-w-5xl mx-auto">
        <Header />
        <LevelSelector />
        <Modules />
        <Resources />
        <Footer />
      </div>
    </div>
  </div>
);
```

## 🧪 Cómo Verificar que Todo Funciona

### 1. Verificación Rápida de Sintaxis
```bash
cd learning-app-mvp2
npm install
npm run dev
```

**Esperado:** El servidor arranca sin errores
**Si falla:** Ver sección "Errores Comunes" abajo

### 2. Verificar en el Navegador

Abre http://localhost:5173

**✅ Deberías ver:**
- Página cargada sin errores en consola
- Header "Tu Ruta de Aprendizaje: IA, Agentes & MCP"
- Botones de nivel (Principiante/Intermedio)
- Botones: Flashcards y Recordatorios
- Módulos expandibles

### 3. Probar Funcionalidades

**Timer Flotante:**
1. Haz clic en cualquier objetivo → "Modo Enfoque"
2. Debería aparecer header morado flotante arriba
3. Puedes scrollear y leer la lección
4. Timer visible con controles

**Flashcards:**
1. Click en botón "Flashcards"
2. Modal se abre
3. Puedes voltear tarjetas
4. Navegación funciona

**Quiz:**
1. Expande módulo → Objetivo
2. Click en círculo para completar
3. Modal de quiz aparece
4. Puedes responder preguntas

## 🐛 Errores Comunes

### Error: "Cannot find module '@supabase/supabase-js'"
```bash
npm install @supabase/supabase-js
```

### Error: "VITE_SUPABASE_URL is not defined"
**Solución:**
```bash
# Copia el template
cp .env.local.template .env.local

# Edita .env.local con tus credenciales
# O comenta temporalmente para probar sin Supabase
```

### Error: "Module not found: lucide-react"
```bash
npm install lucide-react
```

### Error en Build: "Unexpected token"
```bash
# Limpia cache y reinstala
rm -rf node_modules package-lock.json
npm install
```

## 📊 Modo Sin Supabase (Offline)

La app está diseñada para funcionar SIN Supabase también:

- ✅ Fallback a localStorage
- ✅ Preguntas hardcodeadas en el código
- ✅ Progreso guardado localmente
- ⚠️ No hay sincronización en la nube

**Para probar sin Supabase:**
No configures `.env.local` - la app detectará automáticamente y usará modo offline.

## 🔍 Debugging Tips

### Ver errores en consola del navegador:
```
F12 → Console
```

### Verificar que Supabase esté conectado:
```javascript
// En la consola del navegador:
localStorage.getItem('learning-app-user-id')
// Debería devolver algo como: "user_1234567890_abc123"
```

### Limpiar todo y empezar de nuevo:
```bash
# Limpia node_modules
rm -rf node_modules package-lock.json

# Limpia cache del navegador
# F12 → Application → Clear storage → Clear site data

# Reinstala
npm install
npm run dev
```

## ✅ Checklist de Verificación

Antes de reportar un error, verifica:

- [ ] Node.js instalado (v16+): `node --version`
- [ ] npm funciona: `npm --version`
- [ ] Dependencias instaladas: `npm install` sin errores
- [ ] Puerto 5173 libre (o cambia en vite.config.js)
- [ ] Sin errores de sintaxis en App.jsx
- [ ] .env.local configurado (si usas Supabase)
- [ ] Navegador actualizado (Chrome/Edge/Firefox)

## 📞 Ayuda Adicional

Si el error persiste:

1. Revisa la consola del navegador (F12)
2. Revisa la terminal donde corre `npm run dev`
3. Verifica que App.jsx tenga exactamente:
   - 442 llaves de apertura `{`
   - 442 llaves de cierre `}`
   
4. Compara tu versión con la original descargada

---

**Versión:** MVP2 - Corregida
**Última actualización:** Enero 2025
