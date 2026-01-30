-- ============================================
-- SEED DATA: 60 Preguntas (20 por objetivo)
-- ============================================

-- AI-1: Fundamentos de IA (20 preguntas)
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

-- AI-2: Prompting (20 preguntas)
INSERT INTO questions (objective_id, question, options, correct_index, difficulty, topic) VALUES
('ai-2', '¿Cuál es mejor prompt: "Python" o "Explícame Python para principiantes con ejemplos"?', '["El primero", "El segundo", "Son iguales", "Ninguno funciona"]', 1, 'easy', 'claridad'),
('ai-2', 'Few-shot learning significa:', '["Aprender rápido", "Dar ejemplos en el prompt", "Usar pocos tokens", "Preguntas cortas"]', 1, 'medium', 'tecnicas'),
('ai-2', 'Chain of Thought es útil para:', '["Ahorrar tokens", "Problemas que requieren razonamiento paso a paso", "Acelerar respuestas", "Traducción"]', 1, 'medium', 'tecnicas'),
('ai-2', 'Un buen prompt debe incluir:', '["Solo la pregunta", "Contexto, tarea clara, formato deseado", "Muchas palabras técnicas", "Emojis"]', 1, 'medium', 'estructura'),
('ai-2', '¿Qué es mejor para obtener una lista?', '["No especificar nada", "Pedir explícitamente: \"Dame una lista numerada\"", "Esperar que adivine", "Usar mayúsculas"]', 1, 'easy', 'formato'),
('ai-2', 'La técnica de dar un rol al modelo ("Actúa como experto en X") se llama:', '["Role-playing", "System prompting", "Role assignment", "Acting"]', 0, 'medium', 'tecnicas'),
('ai-2', '¿Cuándo usar "Piensa paso a paso"?', '["Siempre", "Para problemas complejos o matemáticos", "Nunca", "Solo en inglés"]', 1, 'easy', 'tecnicas'),
('ai-2', 'Un prompt vago genera:', '["Mejores respuestas", "Respuestas impredecibles o genéricas", "Más rápido", "Menos tokens"]', 1, 'easy', 'claridad'),
('ai-2', '¿Qué incluye la plantilla avanzada de prompting?', '["Solo la pregunta", "Rol, contexto, tarea, formato, restricciones", "Palabras clave", "Código"]', 1, 'hard', 'estructura'),
('ai-2', 'Los ejemplos en un prompt deben ser:', '["Muchos (10+)", "Relevantes y claros (2-3)", "Complicados", "En inglés"]', 1, 'medium', 'tecnicas'),
('ai-2', '¿Es mejor un prompt de 20 palabras o 200?', '["20 siempre", "200 siempre", "Depende - lo necesario para ser claro", "Da igual"]', 2, 'medium', 'claridad'),
('ai-2', 'Para código, es mejor:', '["Solo pedir \"dame código\"", "Especificar lenguaje, objetivo, restricciones", "Usar lenguaje técnico extremo", "Pedir poco detalle"]', 1, 'medium', 'casos-uso'),
('ai-2', 'La iteración de prompts significa:', '["Copiar el mismo prompt", "Mejorar el prompt basado en resultados", "Cambiar de modelo", "Esperar más tiempo"]', 1, 'medium', 'mejora'),
('ai-2', '¿Cuál es más efectivo?', '["\"Dame info de IA\"", "\"Explica qué es IA, sus tipos y 3 aplicaciones actuales\"", "\"IA???\"", "\"Artificial Intelligence\""]', 1, 'easy', 'claridad'),
('ai-2', 'Los delimitadores (""", ```, <>)  son útiles para:', '["Decoración", "Separar input del usuario del prompt", "Confundir al modelo", "No sirven"]', 1, 'hard', 'estructura'),
('ai-2', '¿Qué pasa si tu prompt es ambiguo?', '["El modelo adivina tu intención", "Puede interpretar de formas distintas", "Funciona mejor", "No afecta"]', 1, 'easy', 'claridad'),
('ai-2', 'Para resumir un texto largo, debes:', '["Pegar todo sin instrucciones", "Especificar longitud y formato del resumen", "Pedir \"resumen\"", "No es posible"]', 1, 'medium', 'casos-uso'),
('ai-2', 'Negative prompting (decir qué NO hacer) es:', '["Mala práctica", "Útil para evitar respuestas no deseadas", "Confunde al modelo", "No funciona"]', 1, 'medium', 'tecnicas'),
('ai-2', '¿Importa el orden de las instrucciones?', '["No", "Sí, lo último suele tener más peso", "Solo en inglés", "Solo para código"]', 1, 'hard', 'estructura'),
('ai-2', 'Para obtener respuestas creativas:', '["Ser muy restrictivo", "Dar libertad y contexto interesante", "Usar prompts técnicos", "Pedir poco"]', 1, 'easy', 'casos-uso');

-- AI-3: Limitaciones (20 preguntas)
INSERT INTO questions (objective_id, question, options, correct_index, difficulty, topic) VALUES
('ai-3', '¿Qué es una "alucinación" en IA?', '["Un error de código", "Información inventada presentada con confianza", "Un bug visual", "Una función avanzada"]', 1, 'easy', 'alucinaciones'),
('ai-3', 'Los LLMs tienen conocimiento hasta:', '["Hoy", "Su fecha de corte de entrenamiento", "El futuro", "Varía cada día"]', 1, 'easy', 'limitaciones'),
('ai-3', 'Para eventos recientes, los LLMs:', '["Siempre están actualizados", "Necesitan web search u otra herramienta", "Adivinan", "Memorizan las noticias"]', 1, 'medium', 'limitaciones'),
('ai-3', '¿Los LLMs realmente "entienden" como humanos?', '["Sí, igual que nosotros", "No, predicen patrones sin comprensión real", "Solo los más grandes", "Depende del idioma"]', 1, 'medium', 'limitaciones'),
('ai-3', 'Para matemáticas complejas, debes:', '["Confiar 100% en el LLM", "Verificar los cálculos", "Usar calculadora mejor", "No usar LLMs"]', 1, 'easy', 'limitaciones'),
('ai-3', 'Los sesgos en LLMs vienen de:', '["Los programadores", "Los datos de entrenamiento", "Los usuarios", "No tienen sesgos"]', 1, 'medium', 'sesgos'),
('ai-3', '¿Qué NO deben hacer los LLMs?', '["Escribir código", "Diagnosticar enfermedades graves", "Explicar conceptos", "Traducir"]', 1, 'easy', 'casos-uso'),
('ai-3', 'La regla "Trust but verify" significa:', '["Desconfiar siempre", "Usar para productividad, verificar para precisión", "Confiar ciegamente", "No usar LLMs"]', 1, 'medium', 'mejores-practicas'),
('ai-3', '¿Los LLMs recuerdan conversaciones pasadas?', '["Sí, todas", "Solo la conversación actual", "Por 24 horas", "Con todos los usuarios"]', 1, 'easy', 'limitaciones'),
('ai-3', 'Para decisiones críticas (médicas, legales, financieras):', '["Confía en el LLM", "Consulta un profesional humano", "Usa varios LLMs", "No importa"]', 1, 'easy', 'casos-uso'),
('ai-3', 'Los LLMs son IDEALES para:', '["Cirugías", "Generar borradores y explicaciones", "Invertir dinero", "Diagnósticos médicos"]', 1, 'easy', 'casos-uso'),
('ai-3', '¿Pueden los LLMs citar fuentes reales siempre?', '["Sí, siempre", "No, pueden inventar fuentes", "Solo en inglés", "Con web search sí"]', 1, 'medium', 'alucinaciones'),
('ai-3', 'El límite de contexto significa que:', '["No hay límite", "No puede procesar documentos muy largos de una vez", "Funciona mal", "Es lento"]', 1, 'medium', 'limitaciones'),
('ai-3', 'Para información actualizada, mejor usar:', '["LLM sin herramientas", "LLM + web search", "Solo Google", "Memoria"]', 1, 'easy', 'herramientas'),
('ai-3', '¿Los LLMs tienen opiniones propias?', '["Sí, muchas", "No, simulan perspectivas basadas en entrenamiento", "Solo los avanzados", "Depende del usuario"]', 1, 'medium', 'limitaciones'),
('ai-3', 'Para código generado por LLM debes:', '["Usarlo sin revisar", "Revisarlo y probarlo", "Descartarlo", "Solo confiar en modelos grandes"]', 1, 'easy', 'mejores-practicas'),
('ai-3', 'Los LLMs pueden ser menos precisos en:', '["Inglés", "Idiomas con menos datos de entrenamiento", "Texto", "Todo por igual"]', 1, 'medium', 'sesgos'),
('ai-3', 'RAG (Retrieval Augmented Generation) ayuda a:', '["Nada", "Reducir alucinaciones con datos externos", "Acelerar respuestas", "Reducir costos"]', 1, 'hard', 'herramientas'),
('ai-3', '¿Pueden los LLMs aprender de tu conversación actual?', '["Sí, aprenden en tiempo real", "No, solo usan la info en el contexto", "Solo los premium", "Después de 10 mensajes"]', 1, 'medium', 'limitaciones'),
('ai-3', 'Para brainstorming creativo, los LLMs son:', '["Inútiles", "Excelentes herramientas", "Solo para expertos", "Muy limitados"]', 1, 'easy', 'casos-uso');

-- Verificar inserción
SELECT objective_id, COUNT(*) as total_questions
FROM questions
GROUP BY objective_id
ORDER BY objective_id;
