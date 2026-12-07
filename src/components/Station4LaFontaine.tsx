import {useEffect, useState} from 'react';
import {AlertCircle, CheckCircle2, Pencil} from 'lucide-react';
import {ARTWORK_ASSETS} from '../data/stations';
import {
  STATION4_COLOR_STYLES,
  STATION4_COLORS,
  STATION4_PHRASES,
  STATION4_QUESTIONS,
  Station4Color,
} from '../data/station4LaFontaine';
import {StationProgress} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface Station4LaFontaineProps {
  progress: StationProgress;
  onSelectPhrase: (color: Station4Color, phraseIndex: number) => void;
}

export function Station4LaFontaine({
  progress,
  onSelectPhrase,
}: Station4LaFontaineProps) {
  const [activeColor, setActiveColor] = useState<Station4Color>('red');

  const selectedPhrases =
    (progress.answers.selectedPhrases as Partial<
      Record<Station4Color, number>
    >) ?? {};

  const lastCheckedScore =
    typeof progress.answers.lastCheckedScore === 'number'
      ? progress.answers.lastCheckedScore
      : null;

  const phraseColorMap = new Map<number, Station4Color>();
  for (const color of STATION4_COLORS) {
    const idx = selectedPhrases[color];
    if (typeof idx === 'number') {
      phraseColorMap.set(idx, color);
    }
  }

  useEffect(() => {
    if (progress.itemResults[activeColor] === 'correct') {
      const nextColor = STATION4_COLORS.find(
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
    <div className="flex flex-col gap-3 pb-1">
      {/* Utasítás + eredmény (csak Ellenőrzés után jelenik meg) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-5 py-2.5 shadow-xs">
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
              Helyes válaszok: {lastCheckedScore}/4
            </span>
          </div>
        )}
      </div>

      {/* Kompakt 2×2-es kérdésrács a szöveg fölött */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:gap-3">
        {STATION4_QUESTIONS.map((q) => {
          const style = STATION4_COLOR_STYLES[q.color];
          const isActive = activeColor === q.color;
          const evalState = progress.itemResults[q.color];
          const isCorrect = evalState === 'correct';
          const needsFix =
            progress.checkStatus !== 'idle' && evalState === 'needs_fix';

          const chosenPhraseIdx = selectedPhrases[q.color];
          const chosenPhraseText =
            typeof chosenPhraseIdx === 'number'
              ? STATION4_PHRASES[chosenPhraseIdx]?.text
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
              className={`flex flex-col justify-between gap-1 rounded-2xl border-2 px-4 py-2.5 text-left shadow-xs transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${
                isCorrect ? 'cursor-default' : 'cursor-pointer'
              } ${cardClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-150 ${
                      isActive && !isCorrect
                        ? 'scale-105 bg-[#FFFEFA] shadow-xs'
                        : 'bg-[#FAF8F2]'
                    }`}
                    style={{borderColor: style.hex}}
                  >
                    <Pencil
                      className="h-4 w-4"
                      style={{color: style.hex}}
                      aria-hidden="true"
                    />
                  </span>

                  <div>
                    <p className="text-base font-bold text-[#243025] lg:text-[17px]">
                      {q.question}
                    </p>
                    <p className={`text-xs font-semibold lg:text-sm ${style.labelText}`}>
                      {q.colorLabel}
                      {isActive && !isCorrect ? ' · Kiválasztva' : ''}
                    </p>
                  </div>
                </div>

                {isCorrect && (
                  <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#1E6B40]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Helyes</span>
                  </span>
                )}
                {needsFix && (
                  <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-[#B53030]">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Javítandó</span>
                  </span>
                )}
              </div>

              <p className="truncate pl-[46px] text-sm font-medium text-[#526254]">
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
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-[#DDE4D3] bg-[#FFFEFA] p-4 shadow-xs sm:flex-row sm:items-center lg:gap-6 lg:p-5">
        <figure className="flex shrink-0 items-center gap-3 sm:flex-col sm:gap-1.5">
          <div className="h-26 w-20 overflow-hidden rounded-2xl border border-[#E5EAD9] bg-[#F6F4EA] lg:h-28 lg:w-22">
            <StorybookImage
              src={ARTWORK_ASSETS.laFontainePortrait}
              alt="Jean de La Fontaine francia meseíró történelmi akvarell portréja"
              className="h-full w-full object-cover object-top"
              fallbackTitle="La Fontaine"
            />
          </div>
          <figcaption className="text-left sm:text-center">
            <span className="block font-display text-base font-semibold text-[#243025]">
              La Fontaine
            </span>
            <span className="block text-xs font-medium text-[#5B6B5C] lg:text-sm">
              Francia költő
            </span>
          </figcaption>
        </figure>

        <div className="flex-1">
          <p
            aria-label="La Fontaine szövege – kattints a kijelölendő szövegrészre"
            className="text-lg leading-[1.82] font-medium text-[#243025] lg:text-[20px] xl:text-[22px]"
          >
            {STATION4_PHRASES.map((phrase, idx) => {
              const assignedColor = phraseColorMap.get(phrase.index);
              const style = assignedColor
                ? STATION4_COLOR_STYLES[assignedColor]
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
                  {idx < STATION4_PHRASES.length - 1 ? ' ' : ''}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
