const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'src', 'App.jsx');
const content = `import React, { useState } from 'react';
import { CheckCircle2, Circle, ChevronDown, ChevronRight, BookOpen, Eye, Play, Pause } from 'lucide-react';

// Simplified and repaired App.jsx
const LearningObjectivesApp = () => {
  const [expandedModules, setExpandedModules] = useState({});
  const [completedObjectives, setCompletedObjectives] = useState({});
  const [selectedLevel, setSelectedLevel] = useState('beginner');
  const [focusMode, setFocusMode] = useState(false);
  const [currentFocusObjective, setCurrentFocusObjective] = useState(null);
  const [pomodoroActive, setPomodoroActive] = useState(false);
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60);

  const modules = {
    beginner: [
      {
        id: 'foundational-ai',
        title: '1. Fundamentos de IA',
        icon: BookOpen,
        color: 'bg-blue-500',
        objectives: [
          { id: 'ai-1', text: 'Comprender qué es la IA y LLMs', timeEstimate: '2-3 horas' },
          { id: 'ai-2', text: 'Técnicas básicas de prompting', timeEstimate: '3-4 horas' }
        ]
      }
    ],
    intermediate: [
      {
        id: 'advanced-agents',
        title: '4. Arquitectura de Agentes',
        icon: BookOpen,
        color: 'bg-indigo-500',
        objectives: [
          { id: 'adv-agent-1', text: 'Diseñar workflows agenticos', timeEstimate: '4-5 horas' }
        ]
      }
    ]
  };

  const toggleModule = (moduleId) => setExpandedModules(prev => ({ ...prev, [moduleId]: !prev[moduleId] }));
  const toggleObjective = (objectiveId) => setCompletedObjectives(prev => ({ ...prev, [objectiveId]: !prev[objectiveId] }));
  const startFocusMode = (objective) => { setFocusMode(true); setCurrentFocusObjective(objective); setPomodoroActive(true); };
  const exitFocusMode = () => { setFocusMode(false); setCurrentFocusObjective(null); setPomodoroActive(false); };
  const formatTime = s => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

  const currentModules = modules[selectedLevel];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {focusMode && currentFocusObjective && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-purple-600 text-white">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white bg-opacity-20 p-2 rounded-full"><Eye className="w-5 h-5" /></div>
              <div>
                <p className="font-semibold text-sm">Modo Enfoque</p>
                <p className="text-xs truncate">{currentFocusObjective.text}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-2xl font-bold">{formatTime(pomodoroTime)}</div>
              <button onClick={() => setPomodoroActive(!pomodoroActive)} className="px-3 py-2 bg-white bg-opacity-20 rounded">{pomodoroActive ? <Pause /> : <Play />}</button>
              <button onClick={exitFocusMode} className="px-3 py-2 bg-white bg-opacity-20 rounded">Salir</button>
            </div>
          </div>
        </div>
      )}

      <div className={focusMode ? 'pt-24' : ''}>
        <div className="max-w-5xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold">🎯 Tu Ruta de Aprendizaje</h1>
            <p className="text-slate-600">Objetivos estructurados para aprender IA y agentes</p>
          </header>

          <div className="bg-white rounded-xl shadow p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button onClick={() => setSelectedLevel('beginner')} className={`px-4 py-2 rounded ${selectedLevel==='beginner'?'bg-blue-500 text-white':''}`}>🌱 Principiante</button>
                <button onClick={() => setSelectedLevel('intermediate')} className={`px-4 py-2 rounded ${selectedLevel==='intermediate'?'bg-purple-500 text-white':''}`}>🚀 Intermedio</button>
              </div>
            </div>

            <div className="mt-4">
              {currentModules.map(mod => {
                const Icon = mod.icon;
                const isExpanded = expandedModules[mod.id];
                const completedCount = mod.objectives.filter(o => completedObjectives[o.id]).length;

                return (
                  <div key={mod.id} className="mb-4 border rounded">
                    <button onClick={() => toggleModule(mod.id)} className="w-full text-left px-6 py-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`${mod.color} p-3 rounded`}><Icon className="w-6 h-6 text-white" /></div>
                        <div>
                          <h3 className="font-semibold">{mod.title}</h3>
                          <p className="text-sm text-slate-500">{completedCount} de {mod.objectives.length} completados</p>
                        </div>
                      </div>
                      {isExpanded ? <ChevronDown /> : <ChevronRight />}
                    </button>

                    {isExpanded && (
                      <div className="px-6 pb-6 space-y-4">
                        {mod.objectives.map(obj => (
                          <div key={obj.id} className="border rounded p-4">
                            <div className="flex items-start gap-3">
                              <button onClick={() => toggleObjective(obj.id)} className="mt-1">
                                {completedObjectives[obj.id] ? <CheckCircle2 className="w-6 h-6 text-green-500" /> : <Circle className="w-6 h-6 text-slate-300" />}
                              </button>
                              <div className="flex-1">
                                <p className={`font-medium ${completedObjectives[obj.id]?'text-slate-500 line-through':''}`}>{obj.text}</p>
                                <div className="mt-3">
                                  <button onClick={() => startFocusMode(obj)} className="px-3 py-1 bg-purple-100 rounded">Modo Enfoque</button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <footer className="mt-6 text-center text-sm text-slate-500">
            💡 Marca objetivos • 🎯 Modo Enfoque • 📚 Flashcards • ⏰ Recordatorios
          </footer>
        </div>
      </div>
    </div>
  );
};

export default LearningObjectivesApp;
`;

fs.writeFileSync(file, content, 'utf8');
console.log('Wrote', file);
