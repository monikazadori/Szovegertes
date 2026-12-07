import {useEffect, useState} from 'react';
import {AlertCircle, CheckCircle2, Pencil} from 'lucide-react';
import {ARTWORK_ASSETS} from '../data/stations';
import {
  STATION2_COLOR_STYLES,
  STATION2_COLORS,
  STATION2_PHRASES,
  STATION2_QUESTIONS,
  Station2Color,
} from '../data/station2Aesop';
import {StationProgress} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface Station2AesopProps {
  progress: StationProgress;
  onSelectPhrase: (color: Station2Color, phraseIndex: number) => void;
}

export function Station2Aesop({progress, onSelectPhrase}: Station2AesopProps) {
  const [activeColor, setActiveColor] = useState<Station2Color>('red');

  const selectedPhrases =
    (progress.answers.selectedPhrases as Partial<
      Record<Station2Color, number>
    >) ?? {};

  const lastCheckedScore =
    typeof progress.answers.lastCheckedScore === 'number'
      ? progress.answers.lastCheckedScore
      : null;

  // Map phrase index -> assigned pencil color
  const phraseColorMap = new Map<number, Station2Color>();
  for (const color of STATION2_COLORS) {
    const idx = selectedPhrases[color];
    if (typeof idx === 'number') {
      phraseColorMap.set(idx, color);
    }
  }

  // When the active pencil becomes verified correct, switch automatically to the next unfinished pencil
  useEffect(() => {
    if (progress.itemResults[activeColor] === 'correct') {
      const nextColor = STATION2_COLORS.find(
        (c) => progress.itemResults[c] !== 'correct'
      );
      if (nextColor) {
        setActiveColor(nextColor);
      }
    }
  }, [progress.itemResults, activeColor]);

  const showResultSummary =
    progress.checkStatus !== 'idle' && lastCheckedScore !== null;

  return (
    <div className="flex flex-col gap-3.5 pb-2">
      {/* Utasítás + eredmény (eredmény kizárólag Ellenőrzés után) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-5 py-3 shadow-xs">
        <p className="text-lg font-bold text-[#243025] lg:text-xl">
          Olvasd el a szöveget! Jelöld a kérdésekre adott válaszokat a megfelelő
          színnel!
        </p>

        {showResultSummary && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {progress.feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-sm font-semibold lg:text-base ${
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
              Helyes válaszok: {lastCheckedScore}/4
            </span>
          </div>
        )}
      </div>

      {/* Négy kérdés a szöveg fölött, két sorban (2×2) a színes ceruzákkal */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-3.5">
        {STATION2_QUESTIONS.map((q) => {
          const style = STATION2_COLOR_STYLES[q.color];
          const isActive = activeColor === q.color;
          const evalState = progress.itemResults[q.color];
          const isCorrect = evalState === 'correct';
          const needsFix =
            progress.checkStatus !== 'idle' && evalState === 'needs_fix';

          const chosenPhraseIdx = selectedPhrases[q.color];
          const chosenPhraseText =
            typeof chosenPhraseIdx === 'number'
              ? STATION2_PHRASES[chosenPhraseIdx]?.text
              : null;

          let cardClass =
            'border-[#DDE4D3] bg-[#FFFEFA] hover:border-[#C5D1B6]';
          if (isActive && !isCorrect) {
            cardClass = `${style.activeBorder} ${style.activeBg}`;
          } else if (isCorrect) {
            cardClass = 'border-[#A7D3B9] bg-[#F5FBF7]';
          } else if (needsFix) {
            cardClass = 'border-[#E5B5B5] bg-[#FEF7F7]';
          }

          return (
            <button
              key={q.id}
              type="button"
              disabled={isCorrect}
              aria-pressed={isActive}
              onClick={() => setActiveColor(q.color)}
              className={`flex flex-col justify-between gap-1.5 rounded-2xl border-2 px-4 py-3 text-left shadow-xs transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${
                isCorrect ? 'cursor-default' : 'cursor-pointer'
              } ${cardClass}`}
            >
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-150 ${
                      isActive && !isCorrect
                        ? 'scale-105 bg-[#FFFEFA] shadow-xs'
                        : 'bg-[#FAF8F2]'
                    }`}
                    style={{borderColor: style.hex}}
                  >
                    <Pencil
                      className="h-5 w-5"
                      style={{color: style.hex}}
                      aria-hidden="true"
                    />
                  </span>

                  <div>
                    <p className="text-base font-bold text-[#243025] lg:text-lg">
                      {q.question}
                    </p>
                    <p className={`text-sm font-semibold ${style.labelText}`}>
                      {q.colorLabel}
                      {isActive && !isCorrect ? ' · Kiválasztva' : ''}
                    </p>
                  </div>
                </div>

                {isCorrect && (
                  <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#1E6B40] lg:text-base">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Helyes</span>
                  </span>
                )}
                {needsFix && (
                  <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#B53030] lg:text-base">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Javítandó</span>
                  </span>
                )}
              </div>

              <p className="pl-[52px] text-sm font-medium text-[#526254] lg:text-base">
                {chosenPhraseText ? (
                  <span>
                    Jelölve:{' '}
                    <strong className="text-[#243025]">{chosenPhraseText}</strong>
                  </span>
                ) : (
                  <span className="text-[#728274]">
                    Kattints ide, majd jelöld a szövegrészt!
                  </span>
                )}
              </p>
            </button>
          );
        })}
      </div>

      {/* Portré + összefüggő tankönyvi bekezdés keretek nélkül */}
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-[#DDE4D3] bg-[#FFFEFA] p-5 shadow-xs sm:flex-row sm:items-center lg:p-7">
        <figure className="flex shrink-0 items-center gap-3 sm:flex-col sm:gap-1.5">
          <div className="h-28 w-22 overflow-hidden rounded-2xl border border-[#E5EAD9] bg-[#F6F4EA] lg:h-32 lg:w-24">
            <StorybookImage
              src={ARTWORK_ASSETS.aesopPortrait}
              alt="Aiszóposz ókori görög meseíró akvarell portréja"
              className="h-full w-full object-cover"
              fallbackTitle="Aiszóposz"
            />
          </div>
          <figcaption className="text-left sm:text-center">
            <span className="block font-display text-base font-semibold text-[#243025]">
              Aiszóposz
            </span>
            <span className="block text-xs font-medium text-[#5B6B5C] lg:text-sm">
              Ókori görög író
            </span>
          </figcaption>
        </figure>

        <div className="flex-1">
          <p
            aria-label="Aiszóposz szövege – kattints a kijelölendő szövegrészre"
            className="text-xl leading-[1.9] font-medium text-[#243025] lg:text-[22px] xl:text-[24px]"
          >
            {STATION2_PHRASES.map((phrase, idx) => {
              const assignedColor = phraseColorMap.get(phrase.index);
              const style = assignedColor
                ? STATION2_COLOR_STYLES[assignedColor]
                : null;
              const isLockedPhrase =
                assignedColor !== undefined &&
                progress.itemResults[assignedColor] === 'correct';
              const activeDisabled =
                progress.itemResults[activeColor] === 'correct';

              return (
                <span key={phrase.index}>
                  <span
                    role="button"
                    tabIndex={0}
                    aria-pressed={assignedColor !== undefined}
                    onClick={() => {
                      if (isLockedPhrase || activeDisabled) return;
                      onSelectPhrase(activeColor, phrase.index);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (isLockedPhrase || activeDisabled) return;
                        onSelectPhrase(activeColor, phrase.index);
                      }
                    }}
                    className={`rounded-sm px-0.5 py-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${
                      isLockedPhrase || activeDisabled
                        ? 'cursor-default'
                        : 'cursor-pointer hover:bg-[#EFEBE0]'
                    } ${
                      style
                        ? `${style.highlightBg} ${style.underlineClass}`
                        : ''
                    }`}
                  >
                    {phrase.text}
                  </span>
                  {idx < STATION2_PHRASES.length - 1 ? ' ' : ''}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
