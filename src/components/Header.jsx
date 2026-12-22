import { Menu, FlaskConical } from 'lucide-react';

export function Header({ alias, completedCount, totalCount, onOpenMenu }) {
  const progress = Math.round((completedCount / totalCount) * 100);

  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="bg-cyan-500/20 text-cyan-400 p-2 rounded-xl shrink-0">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div className="truncate">
            <h1 className="text-sm font-bold text-white leading-tight truncate">
              Cosmocaixa Mobile Learning App
            </h1>
            <p className="text-xs text-slate-400 truncate">
              Qui ets?: <span className="text-cyan-400 font-medium">{alias}</span>
            </p>
          </div>
        </div>

        <button
          onClick={onOpenMenu}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 active:scale-95 transition text-slate-100 px-3 py-2 rounded-xl text-sm font-medium shrink-0"
          aria-label="Abrir mapa de preguntas"
        >
          <span className="text-xs text-cyan-400 font-bold">
            {completedCount}/{totalCount}
          </span>
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Barra de progreso */}
      <div className="max-w-md mx-auto mt-2.5 h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}