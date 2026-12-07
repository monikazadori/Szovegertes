import {AlertCircle, CheckCircle2, MessageCircle} from 'lucide-react';
import {
  STATION8_INSTRUCTION,
  STATION8_ORAL_QUESTION,
  STATION8_QUESTIONS,
  STATION8_SUBTITLE,
} from '../data/station8Moral';
import {StationProgress} from '../types/investigation';

interface Station8MoralProps {
  progress: StationProgress;
  onSelectChoice: (questionId: number, optionId: 'a' | 'b' | 'c') => void;
}

export function Station8Moral({
  progress,
  onSelectChoice,
}: Station8MoralProps) {
  const choices =
    (progress.answers.choices as Record<string, 'a' | 'b' | 'c'>) ?? {};

  const lastCheckedScore =
    typeof progress.answers.lastCheckedScore === 'number'
      ? progress.answers.lastCheckedScore
      : null;

  const showResultSummary =
    progress.checkStatus !== 'idle' && lastCheckedScore !== null;

  const isSolved = progress.checkStatus === 'correct';

  return (
    <div className="flex flex-col gap-3.5 pb-1">
      {/* Kompakt alcím + utasítás + csak ellenőrzés után megjelenő eredmény */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-5 py-3 shadow-xs">
        <div className="flex flex-col gap-0.5">
          <p className="font-display text-base font-bold text-[#9A4723] lg:text-lg">
            {STATION8_SUBTITLE}
          </p>
          <p className="text-lg font-bold text-[#243025] lg:text-xl">
            {STATION8_INSTRUCTION}
          </p>
        </div>

        {showResultSummary && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {progress.feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-sm font-semibold lg:text-base ${
                  isSolved
                    ? 'border-[#A7D3B9] bg-[#E8F6EE] text-[#1E6B40]'
                    : 'border-[#E5B5B5] bg-[#FCEAEA] text-[#B53030]'
                }`}
              >
                {isSolved ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{progress.feedbackMessage}</span>
              </div>
            )}

            <span
              className={`text-base font-bold tabular-nums lg:text-lg ${
                isSolved ? 'text-[#1E6B40]' : 'text-[#B53030]'
              }`}
            >
              Helyes válaszok: {lastCheckedScore}/3
            </span>
          </div>
        )}
      </div>

      {/* Három kérdéskártya – tartalomhoz igazodó magassággal */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 lg:gap-5">
        {STATION8_QUESTIONS.map((q) => {
          const key = String(q.id);
          const chosen = choices[key];
          const evalState = progress.itemResults[key];
          const isCorrect = evalState === 'correct';
          const needsFix =
            progress.checkStatus !== 'idle' && evalState === 'needs_fix';

          let cardClass = 'border-[#DDE4D3] bg-[#FFFEFA]';
          if (isCorrect) {
            cardClass = 'border-[#A7D3B9] bg-[#F5FBF7]';
          } else if (needsFix) {
            cardClass = 'border-[#E5B5B5] bg-[#FEF7F7]';
          }

          return (
            <div
              key={q.id}
              className={`flex h-auto flex-col gap-3 rounded-3xl border-2 p-4 shadow-xs lg:p-5 ${cardClass}`}
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-lg font-bold leading-snug text-[#243025] lg:text-xl">
                  {q.question}
                </h2>
                {isCorrect && (
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1E6B40]"
                    aria-label="Helyes válasz"
                  />
                )}
                {needsFix && (
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#B53030]"
                    aria-label="Javítandó válasz"
                  />
                )}
              </div>

              <div
                role="radiogroup"
                aria-label={q.question}
                className="flex flex-col gap-2.5"
              >
                {q.options.map((option) => {
                  const isSelected = chosen === option.id;

                  let btnClass =
                    'border-[#D8E0CD] bg-[#FAF8F2] text-[#243025] hover:border-[#C2592B] hover:bg-[#FFF8F4]';

                  if (isCorrect && isSelected) {
                    btnClass =
                      'border-[#1E6B40] bg-[#E6F5EC] text-[#144D2D]';
                  } else if (needsFix && isSelected) {
                    btnClass =
                      'border-[#B53030] bg-[#FCEAEA] text-[#8F1F1F]';
                  } else if (isSelected) {
                    btnClass =
                      'border-[#C2592B] bg-[#FFF1E8] text-[#243025] ring-2 ring-[#C2592B]/20';
                  }

                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isCorrect}
                      onClick={() => onSelectChoice(q.id, option.id)}
                      className={`flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2.5 text-left text-base font-semibold leading-snug transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:text-[17px] ${
                        isCorrect ? 'cursor-default' : 'cursor-pointer'
                      } ${btnClass}`}
                    >
                      <span className="flex-1">{option.text}</span>

                      {isCorrect && isSelected && (
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-[#1E6B40]"
                          aria-hidden="true"
                        />
                      )}
                      {needsFix && isSelected && (
                        <AlertCircle
                          className="h-5 w-5 shrink-0 text-[#B53030]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sikeres megoldás után megjelenő szóbeli kérdés */}
      {isSolved && (
        <section
          aria-label="Szóbeli beszélgető kérdés"
          className="rounded-2xl border-2 border-[#BBD8C5] bg-[#F4FBF6] px-5 py-3.5 shadow-xs"
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-[#1E6B40]">
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="font-display text-base font-bold lg:text-lg">
                Beszélgessetek róla!
              </span>
            </div>
            <p className="text-lg font-bold text-[#243025] lg:text-xl">
              „{STATION8_ORAL_QUESTION}”
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
