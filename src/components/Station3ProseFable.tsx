import {AlertCircle, CheckCircle2, Eye} from 'lucide-react';
import {ARTWORK_ASSETS} from '../data/stations';
import {
  STATION3_INSTRUCTION,
  STATION3_OBSERVATION_PROMPT,
  STATION3_STATEMENTS,
  STATION3_SUBTITLE,
  Station3Statement,
} from '../data/station3AesopFable';
import {StationProgress} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface Station3ProseFableProps {
  progress: StationProgress;
  onSelectChoice: (statementId: number, value: boolean) => void;
}

export function Station3ProseFable({
  progress,
  onSelectChoice,
}: Station3ProseFableProps) {
  const choices =
    (progress.answers.choices as Record<string, boolean>) ?? {};

  const lastCheckedScore =
    typeof progress.answers.lastCheckedScore === 'number'
      ? progress.answers.lastCheckedScore
      : null;

  const showResultSummary =
    progress.checkStatus !== 'idle' && lastCheckedScore !== null;

  const leftStatements = STATION3_STATEMENTS.slice(0, 4);
  const rightStatements = STATION3_STATEMENTS.slice(4, 8);

  const renderStatementCard = (statement: Station3Statement) => {
    const key = String(statement.id);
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

    const renderOptionButton = (value: boolean, label: string) => {
      const isSelected = chosen === value;

      let btnClass =
        'border-[#D8E0CD] bg-[#FAF8F2] text-[#243025] hover:border-[#C2592B] hover:bg-[#FFF8F4]';

      if (isCorrect && isSelected) {
        btnClass = 'border-[#1E6B40] bg-[#E6F5EC] text-[#144D2D]';
      } else if (needsFix && isSelected) {
        btnClass = 'border-[#B53030] bg-[#FCEAEA] text-[#8F1F1F]';
      } else if (isSelected) {
        btnClass = 'border-[#C2592B] bg-[#FFF1E8] text-[#243025]';
      }

      return (
        <button
          type="button"
          disabled={isCorrect}
          aria-pressed={isSelected}
          onClick={() => onSelectChoice(statement.id, value)}
          className={`flex min-h-[42px] items-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:text-base ${
            isCorrect ? 'cursor-default' : 'cursor-pointer'
          } ${btnClass}`}
        >
          <span>{label}</span>
          {isCorrect && isSelected && (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[#1E6B40]"
              aria-hidden="true"
            />
          )}
          {needsFix && isSelected && (
            <AlertCircle
              className="h-4 w-4 shrink-0 text-[#B53030]"
              aria-hidden="true"
            />
          )}
        </button>
      );
    };

    return (
      <div
        key={statement.id}
        className={`flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border-2 px-4 py-2.5 shadow-xs sm:flex-nowrap ${cardClass}`}
      >
        <div className="flex items-start gap-2">
          <span className="font-display text-base font-bold text-[#9A4723] tabular-nums lg:text-lg">
            {statement.id}.
          </span>
          <p className="text-base font-semibold leading-snug text-[#243025] lg:text-[17px] xl:text-lg">
            {statement.text}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {needsFix && typeof chosen !== 'boolean' && (
            <AlertCircle
              className="h-5 w-5 shrink-0 text-[#B53030]"
              aria-label="Válasz szükséges"
            />
          )}
          {renderOptionButton(true, 'Igaz')}
          {renderOptionButton(false, 'Hamis')}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-3 pb-1">
      {/* Kompakt bevezető: kis illusztráció + alcím + megfigyelési szempont */}
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-4 py-2.5 shadow-xs sm:flex-row lg:px-5 lg:py-3">
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#E5EAD9] bg-[#F6F4EA] lg:h-22 lg:w-30">
          <StorybookImage
            src={ARTWORK_ASSETS.aesopTreeRavenMeatFox}
            alt="Fa ágán ülő fekete holló csőrében hússal, alatta a figyelő vörös rókával"
            className="h-full w-full object-cover"
            fallbackTitle="A holló és a róka"
          />
        </div>

        <div className="flex-1 text-center sm:text-left">
          <h2 className="font-display text-lg font-bold text-[#9A4723] lg:text-xl">
            {STATION3_SUBTITLE}
          </h2>
          <p className="mt-1 flex flex-wrap items-center justify-center gap-2 text-base font-medium text-[#2F3B30] sm:justify-start lg:text-lg">
            <Eye
              className="h-5 w-5 shrink-0 text-[#C2592B]"
              aria-hidden="true"
            />
            <span>{STATION3_OBSERVATION_PROMPT}</span>
          </p>
        </div>
      </div>

      {/* Utasítás + eredmény (csak Ellenőrzés után jelenik meg) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-5 py-2.5 shadow-xs">
        <p className="text-lg font-bold text-[#243025] lg:text-xl">
          {STATION3_INSTRUCTION}
        </p>

        {showResultSummary && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {progress.feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-1 text-sm font-semibold lg:text-base ${
                  progress.checkStatus === 'correct'
                    ? 'border-[#A7D3B9] bg-[#E8F6EE] text-[#1E6B40]'
                    : 'border-[#E5B5B5] bg-[#FCEAEA] text-[#B53030]'
                }`}
              >
                {progress.checkStatus === 'correct' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{progress.feedbackMessage}</span>
              </div>
            )}

            <span
              className={`text-base font-bold tabular-nums lg:text-lg ${
                progress.checkStatus === 'correct'
                  ? 'text-[#1E6B40]'
                  : 'text-[#B53030]'
              }`}
            >
              Helyes válaszok: {lastCheckedScore}/8
            </span>
          </div>
        )}
      </div>

      {/* Nyolc állítás két oszlopban, oszloponként néggyel */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
        <div className="flex flex-col gap-2.5">
          {leftStatements.map(renderStatementCard)}
        </div>
        <div className="flex flex-col gap-2.5">
          {rightStatements.map(renderStatementCard)}
        </div>
      </div>
    </div>
  );
}
