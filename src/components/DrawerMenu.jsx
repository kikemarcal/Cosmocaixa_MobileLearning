import { X, Lock, CheckCircle2, Circle, FileText, ChevronRight } from 'lucide-react';

export function DrawerMenu({
  isOpen,
  onClose,
  questions,
  currentQuestionId,
  responses,
  isUnlocked,
  onSelectQuestion,
  onReset,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Fondo oscuro */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Panel lateral */}
      <aside className="relative w-full max-w-xs bg-slate-900 h-full border-l border-slate-800 shadow-2xl flex flex-col">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-white text-lg">Mapa del recorrido</h2>
            <p className="text-xs text-slate-400">
              Acierta los test para desbloquear retos
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-2">
          {questions.map((q) => {
            const unlocked = isUnlocked(q);
            const resp = responses[q.id];
            const isCompleted =
              (q.type === 'test' && resp?.isCorrect) ||
              (q.type === 'text' && resp?.answer?.trim().length > 0);
            const isCurrent = q.id === currentQuestionId;

            return (
              <button
                key={q.id}
                disabled={!unlocked}
                onClick={() => {
                  onSelectQuestion(q.id);
                  onClose();
                }}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center gap-3 ${
                  isCurrent
                    ? 'bg-cyan-500/15 border-cyan-500/60 text-white'
                    : unlocked
                    ? 'bg-slate-800/70 border-slate-700/70 text-slate-200 hover:bg-slate-800'
                    : 'bg-slate-900/40 border-slate-800/50 text-slate-500 cursor-not-allowed'
                }`}
              >
                <div className="shrink-0">
                  {!unlocked ? (
                    <Lock className="w-5 h-5 text-slate-600" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : q.type === 'text' ? (
                    <FileText className="w-5 h-5 text-amber-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-cyan-400" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                      P{q.order} · {q.module}
                    </span>
                  </div>
                  <p className="text-sm font-semibold truncate">{q.title}</p>
                  {!unlocked && (
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Requiere acertar la P{q.prerequisiteId}
                    </p>
                  )}
                  {resp?.attempts > 0 && !isCompleted && (
                    <p className="text-[11px] text-amber-400 mt-0.5">
                      {resp.attempts} {resp.attempts === 1 ? 'intento' : 'intentos'}
                    </p>
                  )}
                </div>

                {unlocked && (
                  <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={onReset}
            className="w-full py-2.5 text-xs font-medium text-rose-400 hover:bg-rose-500/10 rounded-xl transition border border-rose-500/20"
          >
            Reiniciar sesión de prueba
          </button>
        </div>
      </aside>
    </div>
  );
}