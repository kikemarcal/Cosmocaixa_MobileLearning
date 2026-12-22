import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  Send,
  RotateCcw,
} from 'lucide-react';

export function QuestionCard({
  question,
  savedResponse,
  onSubmitTest,
  onSubmitText,
  nextUnlockedQuestion,
  onGoNext,
}) {
  const [selectedOption, setSelectedOption] = useState(
    savedResponse?.answer || ''
  );
  const [textAnswer, setTextAnswer] = useState(savedResponse?.answer || '');
  const [showHint, setShowHint] = useState(false);

  // Al cambiar de pregunta, sincronizamos el estado local
  useEffect(() => {
    setSelectedOption(savedResponse?.answer || '');
    setTextAnswer(savedResponse?.answer || '');
    setShowHint(false);
  }, [question.id, savedResponse?.answer]);

  const isTest = question.type === 'test';
  const isSolved =
    (isTest && savedResponse?.isCorrect) ||
    (!isTest && savedResponse?.answer?.trim().length > 0);
  const hasFailedAttempt =
    isTest && savedResponse?.attempts > 0 && !savedResponse?.isCorrect;

  const handleTestSubmit = (e) => {
    e.preventDefault();
    if (!selectedOption) return;
    onSubmitTest(question, selectedOption);
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!textAnswer.trim()) return;
    onSubmitText(question, textAnswer.trim());
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
      {/* Etiqueta de módulo */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/20">
          Pregunta {question.order} · {question.module}
        </span>
        <span className="text-xs text-slate-400 font-medium">
          {isTest ? 'Tipo Test' : 'Respuesta libre'}
        </span>
      </div>

      {/* Título y enunciado */}
      <h2 className="text-xl font-bold text-white leading-snug mb-2">
        {question.title}
      </h2>
      <p className="text-slate-300 text-sm leading-relaxed mb-5">
        {question.prompt}
      </p>

      {/* Formulario según tipo */}
      {isTest ? (
        <form onSubmit={handleTestSubmit} className="space-y-3">
          {question.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={isSolved}
                onClick={() => setSelectedOption(opt.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 active:scale-[0.99] ${
                  isSelected
                    ? isSolved
                      ? 'bg-emerald-500/15 border-emerald-500 text-emerald-100'
                      : 'bg-cyan-500/15 border-cyan-500 text-white'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-200 hover:bg-slate-800'
                } ${isSolved && !isSelected ? 'opacity-50' : ''}`}
              >
                <span
                  className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 uppercase mt-0.5 ${
                    isSelected
                      ? isSolved
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-cyan-500 text-slate-950'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {opt.id}
                </span>
                <span className="text-sm leading-snug">{opt.text}</span>
              </button>
            );
          })}

          {!isSolved && (
            <button
              type="submit"
              disabled={!selectedOption}
              className="w-full mt-2 py-3.5 px-4 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              {hasFailedAttempt ? (
                <>
                  <RotateCcw className="w-4 h-4" /> Volver a comprobar
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Comprobar respuesta
                </>
              )}
            </button>
          )}
        </form>
      ) : (
        <form onSubmit={handleTextSubmit} className="space-y-3">
          <textarea
            value={textAnswer}
            onChange={(e) => setTextAnswer(e.target.value)}
            placeholder={question.placeholder || 'Escribe tu respuesta...'}
            rows={5}
            className="w-full bg-slate-800/80 border border-slate-700 focus:border-cyan-500 focus:outline-none rounded-xl p-3.5 text-sm text-white placeholder-slate-500 resize-none"
          />
          <button
            type="submit"
            disabled={!textAnswer.trim()}
            className="w-full py-3.5 px-4 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {isSolved ? 'Actualizar respuesta' : 'Guardar respuesta'}
          </button>
        </form>
      )}

      {/* Feedback de estado */}
      {isSolved && (
        <div className="mt-4 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold text-emerald-300">
              {isTest ? '¡Respuesta correcta!' : '¡Respuesta guardada!'}
            </p>
            <p className="text-emerald-100/80 text-xs mt-0.5">
              {isTest
                ? `Completado en ${savedResponse.attempts} ${
                    savedResponse.attempts === 1 ? 'intento' : 'intentos'
                  }.`
                : 'Puedes editar tu reflexión en cualquier momento desde el menú.'}
            </p>
          </div>
        </div>
      )}

      {hasFailedAttempt && (
        <div className="mt-4 p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 flex items-start gap-3">
          <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold text-rose-300">No es correcto todavía</p>
            <p className="text-rose-100/80 text-xs mt-0.5">
              Llevas {savedResponse.attempts}{' '}
              {savedResponse.attempts === 1 ? 'intento' : 'intentos'}. Revisa el
              módulo o usa la pista.
            </p>
          </div>
        </div>
      )}

      {/* Botón de pista */}
      {question.hint && !isSolved && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="text-xs font-medium text-amber-400 hover:text-amber-300 flex items-center gap-1.5"
          >
            <Lightbulb className="w-4 h-4" />
            {showHint ? 'Ocultar pista' : '¿Necesitas una pista?'}
          </button>
          {showHint && (
            <p className="mt-2 text-xs text-amber-200/90 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3">
              {question.hint}
            </p>
          )}
        </div>
      )}

      {/* Botón para avanzar si hay una siguiente pregunta desbloqueada */}
      {isSolved && nextUnlockedQuestion && (
        <button
          onClick={() => onGoNext(nextUnlockedQuestion.id)}
          className="w-full mt-4 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition flex items-center justify-center gap-2 border border-slate-700"
        >
          Ir a: {nextUnlockedQuestion.title}
          <ArrowRight className="w-4 h-4 text-cyan-400" />
        </button>
      )}
    </div>
  );
}