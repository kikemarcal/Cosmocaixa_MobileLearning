import { useState, useEffect } from 'react';
import { FlaskConical, ArrowRight } from 'lucide-react';
import { questions } from './data/questions';
import { Header } from './components/Header';
import { DrawerMenu } from './components/DrawerMenu';
import { QuestionCard } from './components/QuestionCard';

const STORAGE_KEY = 'cosmocaixa_mlearning_state_v1';

export default function App() {
  const [alias, setAlias] = useState('');
  const [aliasInput, setAliasInput] = useState('');
  const [responses, setResponses] = useState({});
  const [currentQuestionId, setCurrentQuestionId] = useState(questions[0].id);
  const [menuOpen, setMenuOpen] = useState(false);

  // Cargar progreso guardado al iniciar
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.alias) setAlias(parsed.alias);
        if (parsed.responses) setResponses(parsed.responses);
        if (parsed.currentQuestionId)
          setCurrentQuestionId(parsed.currentQuestionId);
      } catch (e) {
        console.error('Error leyendo localStorage:', e);
      }
    }
  }, []);

  // Guardar cambios automáticamente
  useEffect(() => {
    if (!alias) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ alias, responses, currentQuestionId })
    );
  }, [alias, responses, currentQuestionId]);

  const isUnlocked = (q) => {
    if (!q.prerequisiteId) return true;
    return responses[q.prerequisiteId]?.isCorrect === true;
  };

  const completedCount = questions.filter((q) => {
    const r = responses[q.id];
    if (q.type === 'test') return r?.isCorrect === true;
    return r?.answer?.trim().length > 0;
  }).length;

  const currentQuestion =
    questions.find((q) => q.id === currentQuestionId) || questions[0];

  // Buscar la siguiente pregunta desbloqueada que aún no se haya completado
  const nextUnlockedQuestion = questions.find((q) => {
    if (q.id <= currentQuestion.id) return false;
    if (!isUnlocked(q)) return false;
    const r = responses[q.id];
    if (q.type === 'test') return !r?.isCorrect;
    return !r?.answer?.trim();
  });

  const handleStart = (e) => {
    e.preventDefault();
    if (!aliasInput.trim()) return;
    setAlias(aliasInput.trim());
  };

  const handleSubmitTest = (question, answer) => {
    const isCorrect = answer === question.correctAnswer;
    setResponses((prev) => {
      const prevEntry = prev[question.id] || { attempts: 0 };
      return {
        ...prev,
        [question.id]: {
          answer,
          isCorrect,
          attempts: prevEntry.attempts + 1,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  const handleSubmitText = (question, answer) => {
    setResponses((prev) => {
      const prevEntry = prev[question.id] || { attempts: 0 };
      return {
        ...prev,
        [question.id]: {
          answer,
          isCorrect: null,
          attempts: prevEntry.attempts + 1,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  const handleReset = () => {
    if (!confirm('¿Seguro que quieres borrar el progreso de esta prueba?'))
      return;
    localStorage.removeItem(STORAGE_KEY);
    setAlias('');
    setAliasInput('');
    setResponses({});
    setCurrentQuestionId(questions[0].id);
    setMenuOpen(false);
  };

  // Pantalla 0: Bienvenida e introducción de alias
  if (!alias) {
    return (
      <div className="min-h-dvh bg-slate-950 text-slate-100 flex items-center justify-center p-5">
        <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
          <div className="w-12 h-12 bg-cyan-500/20 text-cyan-400 rounded-2xl flex items-center justify-center mb-4">
            <FlaskConical className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            CosmoCaixa Tech
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed mb-6">
            Explora la Sala Universo, supera los retos tipo test para
            desbloquear nuevas preguntas y registra tus observaciones.
          </p>

          <form onSubmit={handleStart} className="space-y-4">
            <div>
              <label
                htmlFor="alias"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
              >
                Tu nombre o alias
              </label>
              <input
                id="alias"
                type="text"
                value={aliasInput}
                onChange={(e) => setAliasInput(e.target.value)}
                placeholder="Ej: Ana García o Equipo 3"
                className="w-full bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:outline-none rounded-xl px-4 py-3 text-white placeholder-slate-500"
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={!aliasInput.trim()}
              className="w-full py-3.5 px-4 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              Comenzar visita
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100 flex flex-col">
      <Header
        alias={alias}
        completedCount={completedCount}
        totalCount={questions.length}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main className="flex-1 w-full max-w-md mx-auto p-4 pb-10">
        <QuestionCard
          question={currentQuestion}
          savedResponse={responses[currentQuestion.id]}
          onSubmitTest={handleSubmitTest}
          onSubmitText={handleSubmitText}
          nextUnlockedQuestion={nextUnlockedQuestion}
          onGoNext={(id) => setCurrentQuestionId(id)}
        />
      </main>

      <DrawerMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        questions={questions}
        currentQuestionId={currentQuestionId}
        responses={responses}
        isUnlocked={isUnlocked}
        onSelectQuestion={(id) => setCurrentQuestionId(id)}
        onReset={handleReset}
      />
    </div>
  );
}