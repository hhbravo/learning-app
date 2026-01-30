# 🎓 Learning App MVP2 - IA, Agentes & MCP

Plataforma completa de aprendizaje con backend Supabase, tracking de progreso, y sistema de puntuación.

## ✨ Nuevas Características MVP2

### 🗄️ Base de Datos (Supabase)
- ✅ 60 preguntas almacenadas en PostgreSQL
- ✅ Quizzes aleatorios (3 de 20 preguntas)
- ✅ Historial de intentos guardado
- ✅ Progreso persistente en la nube

### 📊 Sistema de Puntuación
- ✅ Tracking por objetivo (mejor score, promedio, intentos)
- ✅ Estadísticas globales del usuario
- ✅ Identificación de temas fuertes/débiles

### 💾 Persistencia
- ✅ Progreso sincronizado en la nube
- ✅ Fallback a localStorage si no hay internet
- ✅ ID de usuario único por dispositivo
- ✅ Configuraciones guardadas (Pomodoro, sonido, recordatorios)

### 🎯 Mejoras UX
- ✅ Timer Pomodoro NO bloqueante (header flotante)
- ✅ Lectura de lecciones mientras timer corre

---

## 🚀 Setup Rápido (10 minutos)

### Paso 1: Instalar
```bash
cd learning-app-mvp2
npm install
```

### Paso 2: Configurar Supabase

1. **Crear proyecto:** https://supabase.com → New Project
2. **Crear tablas:** Ejecuta el script del archivo `SUPABASE-SETUP.md` (Paso 3)
3. **Insertar preguntas:** Ejecuta `supabase-seed.sql`
4. **Obtener credenciales:** Settings → API
5. **Configurar env:**
```bash
cp .env.local.template .env.local
# Edita .env.local con tus credenciales
```

### Paso 3: Ejecutar
```bash
npm run dev
```

📖 **Guía detallada:** Ver `SUPABASE-SETUP.md`

---

## 🎮 Cómo Funciona - Quiz con Supabase

```
Usuario completa lección
      ↓
Hace clic en "Completar"
      ↓
App obtiene 3 preguntas aleatorias de Supabase
      ↓
Usuario responde
      ↓
Se guarda el intento en base de datos
      ↓
Se actualiza el progreso automáticamente
      ↓
Muestra resultados y estadísticas
```

---

## 🗃️ Base de Datos - 5 Tablas

1. **questions** - 60 preguntas (20 por objetivo)
2. **quiz_attempts** - Historial de todos los intentos
3. **user_progress** - Progreso por objetivo
4. **flashcard_progress** - Flashcards dominadas
5. **user_settings** - Configuraciones del usuario

---

## 📦 Archivos Clave

```
├── SUPABASE-SETUP.md      # Guía completa setup BD
├── supabase-seed.sql      # 60 preguntas para cargar
├── .env.local.template    # Template de credenciales
├── src/
│   ├── lib/supabase.js           # Cliente Supabase
│   └── services/quizService.js   # APIs de quiz/progreso
```

---

## 🚀 Deploy

```bash
npm run build
npm run deploy
```

---

## 🔮 Próximas Features

- Dashboard de estadísticas visual
- Modo oscuro
- PWA + notificaciones
- Repetición espaciada
- Certificados

---

¡Feliz aprendizaje! 🎓
"# learning-app" 
