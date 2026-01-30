# 🗄️ Guía de Setup - Supabase para Learning App MVP2

## 📋 Paso 1: Crear Proyecto en Supabase

1. Ve a https://supabase.com
2. Sign up / Login con GitHub
3. Click "New Project"
4. Configura:
   - **Name:** learning-app-db
   - **Database Password:** (guarda esta contraseña - la necesitarás)
   - **Region:** South America (São Paulo) - más cercano a Perú
   - **Pricing Plan:** Free (25K rows, 500MB storage, 2GB bandwidth)
5. Click "Create new project"
6. Espera 2-3 minutos mientras se crea

## 🔑 Paso 2: Obtener Credenciales

1. En tu proyecto, ve a **Settings** (⚙️) → **API**
2. Copia y guarda:
   - **Project URL:** `https://xxx.supabase.co`
   - **anon public key:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## 🗃️ Paso 3: Crear Tablas (Schema)

Ve a **SQL Editor** y ejecuta este script:

```sql
-- ============================================
-- TABLA 1: questions (Banco de preguntas)
-- ============================================
CREATE TABLE questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  objective_id TEXT NOT NULL, -- 'ai-1', 'ai-2', etc.
  question TEXT NOT NULL,
  options JSONB NOT NULL, -- Array de 4 opciones
  correct_index INTEGER NOT NULL, -- 0-3
  difficulty TEXT DEFAULT 'medium', -- 'easy', 'medium', 'hard'
  topic TEXT, -- 'tokens', 'prompting', 'alucinaciones'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para búsquedas rápidas
CREATE INDEX idx_questions_objective ON questions(objective_id);
CREATE INDEX idx_questions_difficulty ON questions(difficulty);

-- ============================================
-- TABLA 2: quiz_attempts (Intentos de quiz)
-- ============================================
CREATE TABLE quiz_attempts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL, -- Por ahora usaremos sessionId del navegador
  objective_id TEXT NOT NULL,
  score INTEGER NOT NULL, -- 0-3
  total_questions INTEGER DEFAULT 3,
  questions_asked JSONB NOT NULL, -- IDs de preguntas mostradas
  user_answers JSONB NOT NULL, -- Respuestas del usuario
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_attempts_user ON quiz_attempts(user_id);
CREATE INDEX idx_attempts_objective ON quiz_attempts(objective_id);
CREATE INDEX idx_attempts_date ON quiz_attempts(completed_at);

-- ============================================
-- TABLA 3: user_progress (Progreso del usuario)
-- ============================================
CREATE TABLE user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  objective_id TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  times_attempted INTEGER DEFAULT 0,
  best_score INTEGER DEFAULT 0, -- Mejor score de 0-3
  average_score DECIMAL(3,2), -- Promedio de todos los intentos
  first_attempt_at TIMESTAMP WITH TIME ZONE,
  last_attempt_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  
  -- Constraint: un registro por usuario+objetivo
  UNIQUE(user_id, objective_id)
);

-- Índices
CREATE INDEX idx_progress_user ON user_progress(user_id);
CREATE INDEX idx_progress_completed ON user_progress(completed);

-- ============================================
-- TABLA 4: flashcard_progress (Progreso flashcards)
-- ============================================
CREATE TABLE flashcard_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  flashcard_id TEXT NOT NULL, -- 'fc-1', 'fc-2', etc.
  mastered BOOLEAN DEFAULT FALSE,
  times_reviewed INTEGER DEFAULT 0,
  last_reviewed_at TIMESTAMP WITH TIME ZONE,
  next_review_at TIMESTAMP WITH TIME ZONE, -- Para repetición espaciada
  
  UNIQUE(user_id, flashcard_id)
);

-- Índices
CREATE INDEX idx_flashcard_user ON flashcard_progress(user_id);
CREATE INDEX idx_flashcard_next_review ON flashcard_progress(next_review_at);

-- ============================================
-- TABLA 5: user_settings (Configuraciones)
-- ============================================
CREATE TABLE user_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE,
  pomodoro_duration INTEGER DEFAULT 25, -- minutos
  sound_enabled BOOLEAN DEFAULT TRUE,
  dark_mode BOOLEAN DEFAULT FALSE,
  reminders JSONB, -- Array de recordatorios
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- FUNCIÓN: Actualizar updated_at automáticamente
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers
CREATE TRIGGER update_questions_updated_at BEFORE UPDATE ON questions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON user_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (Seguridad)
-- ============================================

-- Habilitar RLS en todas las tablas
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE flashcard_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

-- Policy: questions son públicas (todos pueden leer)
CREATE POLICY "Questions are viewable by everyone"
  ON questions FOR SELECT
  USING (true);

-- Policy: Solo admins pueden insertar/actualizar preguntas
-- (Por ahora lo dejamos abierto, después se puede restringir)
CREATE POLICY "Questions can be inserted by anyone"
  ON questions FOR INSERT
  WITH CHECK (true);

-- Policy: Usuarios solo ven sus propios datos
CREATE POLICY "Users can view own attempts"
  ON quiz_attempts FOR SELECT
  USING (true); -- Por ahora público, luego: auth.uid()::text = user_id

CREATE POLICY "Users can insert own attempts"
  ON quiz_attempts FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view own progress"
  ON user_progress FOR ALL
  USING (true);

CREATE POLICY "Users can manage own flashcard progress"
  ON flashcard_progress FOR ALL
  USING (true);

CREATE POLICY "Users can manage own settings"
  ON user_settings FOR ALL
  USING (true);
```

## 📊 Paso 4: Insertar Preguntas Iniciales

Ejecuta este script para cargar las 60 preguntas (20 por objetivo):

```sql
-- Insertar preguntas para ai-1 (20 preguntas)
INSERT INTO questions (objective_id, question, options, correct_index, difficulty, topic) VALUES
('ai-1', '¿Qué es un token en el contexto de LLMs?', '["Una moneda digital", "La unidad básica de procesamiento de texto", "Un tipo de algoritmo", "Una base de datos"]', 1, 'easy', 'tokens'),
('ai-1', '¿Cuántos tokens aproximadamente tiene la palabra "inteligencia"?', '["1 token", "2-3 tokens", "5 tokens", "10 tokens"]', 1, 'medium', 'tokens'),
('ai-1', '¿Qué es el "context window" en un LLM?', '["La pantalla donde escribes", "El límite de memoria del modelo durante una conversación", "El tiempo de respuesta", "El tamaño del modelo"]', 1, 'medium', 'contexto'),
('ai-1', 'Claude tiene un contexto de:', '["10K tokens", "50K tokens", "200K tokens", "1M tokens"]', 2, 'easy', 'contexto'),
('ai-1', '¿Qué significa LLM?', '["Large Language Model", "Limited Learning Machine", "Local Language Manager", "Linear Logic Method"]', 0, 'easy', 'fundamentos'),
('ai-1', '¿Cómo aprenden los LLMs principalmente?', '["Memorizando respuestas exactas", "Prediciendo patrones de lenguaje", "Consultando Google", "Siguiendo reglas programadas"]', 1, 'medium', 'fundamentos'),
('ai-1', 'Un prompt es:', '["El resultado del modelo", "La instrucción que le das al modelo", "Un error del sistema", "El nombre del modelo"]', 1, 'easy', 'prompts'),
('ai-1', '¿Qué fase viene después del entrenamiento inicial?', '["Deployment", "Fine-tuning", "Tokenization", "Compilation"]', 1, 'medium', 'fundamentos'),
('ai-1', 'Los tokens pueden ser:', '["Solo palabras completas", "Palabras, partes de palabras o caracteres", "Solo letras individuales", "Solo números"]', 1, 'easy', 'tokens'),
('ai-1', '¿Por qué son importantes los tokens?', '["Determinan el precio de la IA", "Definen cuánta información puede procesar el modelo", "No son importantes", "Solo afectan la velocidad"]', 1, 'medium', 'tokens'),
('ai-1', 'El contexto de un LLM es:', '["Permanente entre sesiones", "Solo válido durante la conversación actual", "Compartido entre usuarios", "Infinito"]', 1, 'medium', 'contexto'),
('ai-1', '¿Qué pasa cuando superas el límite de tokens?', '["El modelo se rompe", "Se pierde información del inicio", "Todo funciona igual", "Se cobra extra"]', 1, 'hard', 'contexto'),
('ai-1', 'Un buen prompt debe ser:', '["Lo más corto posible", "Claro y específico", "Complicado y técnico", "Siempre en inglés"]', 1, 'easy', 'prompts'),
('ai-1', 'Los LLMs son entrenados con:', '["Solo Wikipedia", "Billones de palabras de internet", "Libros de texto únicamente", "Datos inventados"]', 1, 'medium', 'fundamentos'),
('ai-1', '¿Qué es el fine-tuning?', '["Corregir errores del modelo", "Ajustar el modelo para tareas específicas", "Aumentar el contexto", "Reducir el tamaño"]', 1, 'hard', 'fundamentos'),
('ai-1', 'La regla aproximada es:', '["1 palabra = 1 token", "1 palabra ≈ 1.3 tokens", "1 palabra = 5 tokens", "1 palabra = 0.5 tokens"]', 1, 'medium', 'tokens'),
('ai-1', '¿Los LLMs tienen acceso a internet en tiempo real?', '["Sí, siempre", "Solo con herramientas como web search", "Nunca", "Solo los modelos premium"]', 1, 'hard', 'limitaciones'),
('ai-1', '¿Qué determina la calidad de la respuesta de un LLM?', '["Solo el modelo usado", "La calidad del prompt principalmente", "El horario del día", "El idioma únicamente"]', 1, 'medium', 'prompts'),
('ai-1', 'Los tokens se cuentan en:', '["Solo el input del usuario", "Solo el output del modelo", "Tanto input como output", "No se cuentan"]', 2, 'medium', 'tokens'),
('ai-1', '¿Por qué los modelos tienen fecha de corte de conocimiento?', '["Por limitaciones técnicas", "Fueron entrenados hasta esa fecha", "Para ahorrar dinero", "Es aleatorio"]', 1, 'easy', 'fundamentos');

-- Más preguntas para ai-2 y ai-3...
-- (Por brevedad, mostrar el patrón completo en la guía)
```

*Nota: El script completo con las 60 preguntas está en el archivo `supabase-seed.sql` del proyecto.*

## 🔌 Paso 5: Configurar Variables de Entorno

Crea archivo `.env.local` en la raíz del proyecto:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

⚠️ **IMPORTANTE:** Añade `.env.local` a `.gitignore`

## 📦 Paso 6: Instalar Supabase Client

```bash
npm install @supabase/supabase-js
```

## ✅ Verificación

1. Ve a **Table Editor** en Supabase
2. Deberías ver 5 tablas creadas:
   - questions
   - quiz_attempts
   - user_progress
   - flashcard_progress
   - user_settings

3. La tabla `questions` debería tener 60 filas (20 por objetivo)

## 🎯 Próximos Pasos

1. Integrar Supabase client en la app
2. Migrar lógica de quiz a usar BD
3. Implementar tracking de progreso
4. Dashboard de estadísticas

---

¿Todo listo? ¡Sigamos con el código! 🚀
