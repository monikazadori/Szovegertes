import {useState} from 'react';
import {AlertCircle, BookOpen, CheckCircle2, Hand} from 'lucide-react';
import {ARTWORK_ASSETS} from '../data/stations';
import {STATION1_WORDS, Station1Category} from '../data/station1Words';
import {StationProgress} from '../types/investigation';
import {GlossaryModal} from './GlossaryModal';
import {StorybookImage} from './StorybookImage';

interface Station1WordHuntProps {
  progress: StationProgress;
  onPlaceWord: (word: string, target: Station1Category | null) => void;
}

export function Station1WordHunt({
  progress,
  onPlaceWord,
}: Station1WordHuntProps) {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [dragOverTarget, setDragOverTarget] = useState<
    Station1Category | 'bank' | null
  >(null);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);

  const wordOrder =
    Array.isArray(progress.answers.order) &&
    progress.answers.order.length === STATION1_WORDS.length
      ? (progress.answers.order as string[])
      : STATION1_WORDS.map((w) => w.word);

  const placements =
    (progress.answers.placements as Record<string, Station1Category>) ?? {};

  const lastCheckedScore =
    typeof progress.answers.lastCheckedScore === 'number'
      ? progress.answers.lastCheckedScore
      : null;

  const bankWords = wordOrder.filter((word) => !placements[word]);
  const ravaszWords = wordOrder.filter((word) => placements[word] === 'ravasz');
  const egyugyuWords = wordOrder.filter(
    (word) => placements[word] === 'egyugyu'
  );

  const handleCardClick = (e: React.MouseEvent, word: string) => {
    e.stopPropagation();
    if (progress.itemResults[word] === 'correct') {
      return;
    }
    setSelectedWord((prev) => (prev === word ? null : word));
  };

  const handleTargetClick = (target: Station1Category | null) => {
    if (!selectedWord) return;
    if (progress.itemResults[selectedWord] === 'correct') {
      setSelectedWord(null);
      return;
    }
    onPlaceWord(selectedWord, target);
    setSelectedWord(null);
  };

  const handleDragStart = (e: React.DragEvent, word: string) => {
    if (progress.itemResults[word] === 'correct') {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', word);
    e.dataTransfer.effectAllowed = 'move';
    setSelectedWord(null);
  };

  const handleDragOver = (
    e: React.DragEvent,
    target: Station1Category | 'bank'
  ) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverTarget !== target) {
      setDragOverTarget(target);
    }
  };

  const handleDragLeave = () => {
    setDragOverTarget(null);
  };

  const handleDrop = (
    e: React.DragEvent,
    target: Station1Category | null
  ) => {
    e.preventDefault();
    setDragOverTarget(null);
    const word = e.dataTransfer.getData('text/plain');
    if (word && progress.itemResults[word] !== 'correct') {
      onPlaceWord(word, target);
      setSelectedWord(null);
    }
  };

  const renderWordCard = (word: string, inBucket: boolean) => {
    const evalState = progress.itemResults[word];
    const isCorrect = evalState === 'correct';
    const isWrong = evalState === 'needs_fix';
    const isSelected = selectedWord === word;

    let cardClasses =
      'border-[#C8D3BA] bg-[#FFFEFA] text-[#243025] hover:border-[#C2592B] hover:bg-[#FFF9F4] cursor-grab active:cursor-grabbing';

    if (isCorrect) {
      cardClasses =
        'border-[#1E6B40] bg-[#E6F5EC] text-[#144D2D] cursor-default';
    } else if (isWrong) {
      cardClasses =
        'border-[#B53030] bg-[#FCEAEA] text-[#8F1F1F] hover:border-[#992525] cursor-grab active:cursor-grabbing';
    } else if (isSelected) {
      cardClasses =
        'border-[#C2592B] bg-[#FFF1E8] text-[#243025] ring-3 ring-[#C2592B]/30 cursor-pointer';
    }

    return (
      <button
        key={word}
        type="button"
        draggable={!isCorrect}
        onDragStart={(e) => handleDragStart(e, word)}
        onClick={(e) => handleCardClick(e, word)}
        aria-pressed={isSelected}
        aria-disabled={isCorrect}
        className={`flex min-h-[48px] items-center gap-2 rounded-xl border-2 font-semibold shadow-xs transition-all duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${
          inBucket
            ? 'px-4 py-2 text-lg lg:px-5 lg:py-2.5 lg:text-xl'
            : 'px-4 py-2 text-lg lg:px-5 lg:py-2.5 lg:text-xl xl:text-[22px]'
        } ${cardClasses}`}
      >
        <span>{word}</span>
        {isCorrect && (
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-[#1E6B40]"
            aria-hidden="true"
          />
        )}
        {isWrong && (
          <AlertCircle
            className="h-5 w-5 shrink-0 text-[#B53030]"
            aria-hidden="true"
          />
        )}
      </button>
    );
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3.5">
      {/* Utasítás + Pontszám + Szómagyarázat gomb */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-5 py-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xl font-bold text-[#243025] lg:text-2xl">
            Válogasd szét a szavakat jelentésük szerint!
          </p>
          {selectedWord && (
            <span className="flex items-center gap-1.5 text-base font-semibold text-[#9A4723]">
              <Hand className="h-4 w-4" aria-hidden="true" />
              <span>
                Kiválasztva: „{selectedWord}” – koppints a célterületre!
              </span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 shrink-0">
          {lastCheckedScore !== null && (
            <div
              className={`flex items-center gap-2 text-lg font-bold tabular-nums lg:text-xl ${
                progress.checkStatus === 'correct'
                  ? 'text-[#1E6B40]'
                  : 'text-[#B53030]'
              }`}
            >
              {progress.checkStatus === 'correct' ? (
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              <span>Helyes válaszok: {lastCheckedScore}/10</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsGlossaryOpen(true)}
            className="flex min-h-[46px] items-center gap-2 rounded-xl border border-[#C9D4BA] bg-[#F4F6EE] px-4 py-2 text-base font-semibold text-[#243025] whitespace-nowrap transition-colors duration-150 hover:bg-[#EAEFE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
          >
            <BookOpen className="h-5 w-5 text-[#C2592B]" aria-hidden="true" />
            <span>Szómagyarázat</span>
          </button>
        </div>
      </div>

      {/* Szókártyák tálcája */}
      <div
        onDragOver={(e) => handleDragOver(e, 'bank')}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, null)}
        onClick={() => {
          if (selectedWord && placements[selectedWord]) {
            handleTargetClick(null);
          }
        }}
        className={`flex min-h-[82px] shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-3 transition-colors duration-150 ${
          dragOverTarget === 'bank'
            ? 'border-[#C2592B] bg-[#FFF8F4]'
            : 'border-[#CED8C0] bg-[#FAF8F0]'
        }`}
      >
        {bankWords.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-2.5 lg:gap-3">
            {bankWords.map((word) => renderWordCard(word, false))}
          </div>
        ) : (
          <p className="text-center text-lg font-semibold text-[#48574A] lg:text-xl">
            {progress.checkStatus === 'correct'
              ? 'Minden szó a helyére került!'
              : 'Minden szókártyát elhelyeztél. Nyomd meg az Ellenőrzés gombot!'}
          </p>
        )}

        {progress.feedbackMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-2.5 flex items-center gap-2 rounded-xl border px-4 py-2 text-base font-semibold lg:text-lg ${
              progress.checkStatus === 'correct'
                ? 'border-[#A7D3B9] bg-[#E8F6EE] text-[#1E6B40]'
                : 'border-[#E5B5B5] bg-[#FCEAEA] text-[#B53030]'
            }`}
          >
            {progress.checkStatus === 'correct' ? (
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span>{progress.feedbackMessage}</span>
          </div>
        )}
      </div>

      {/* Két egyforma méretű gyűjtőterület egymás mellett */}
      <div className="grid flex-1 grid-cols-1 gap-4 pb-1 sm:grid-cols-2 lg:gap-6">
        {/* RAVASZ gyűjtőterület */}
        <div
          role="region"
          aria-label="RAVASZ gyűjtőterület"
          onDragOver={(e) => handleDragOver(e, 'ravasz')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'ravasz')}
          onClick={() => handleTargetClick('ravasz')}
          className={`flex min-h-[160px] flex-col rounded-3xl border-2 p-4 shadow-xs transition-colors duration-150 lg:p-5 ${
            dragOverTarget === 'ravasz'
              ? 'border-[#C2592B] bg-[#FFF6F0]'
              : selectedWord
              ? 'border-[#D99A7E] bg-[#FFFEFA] hover:border-[#C2592B] hover:bg-[#FFF9F5] cursor-pointer'
              : 'border-[#D5DEC8] bg-[#FFFEFA]'
          }`}
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#EAEFE1] pb-3">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[#E1E7D8] bg-[#F6F4EA] lg:h-16 lg:w-16">
                <StorybookImage
                  src={ARTWORK_ASSETS.fox}
                  alt="Ravasz vörös róka"
                  className="h-full w-full object-cover"
                  fallbackTitle="Róka"
                />
              </div>
              <h2 className="font-display text-2xl font-bold tracking-wide text-[#243025] lg:text-3xl">
                RAVASZ
              </h2>
            </div>

            {selectedWord && (
              <span className="text-sm font-semibold text-[#9A4723] lg:text-base">
                Ide teszem
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-wrap content-start gap-2.5 pt-3.5 lg:gap-3">
            {ravaszWords.length > 0 ? (
              ravaszWords.map((word) => renderWordCard(word, true))
            ) : (
              <p className="m-auto text-center text-base font-medium text-[#707F72] lg:text-lg">
                Húzd vagy koppints ide a ravasz jelentésű szavakkal!
              </p>
            )}
          </div>
        </div>

        {/* EGYÜGYŰ gyűjtőterület */}
        <div
          role="region"
          aria-label="EGYÜGYŰ gyűjtőterület"
          onDragOver={(e) => handleDragOver(e, 'egyugyu')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, 'egyugyu')}
          onClick={() => handleTargetClick('egyugyu')}
          className={`flex min-h-[160px] flex-col rounded-3xl border-2 p-4 shadow-xs transition-colors duration-150 lg:p-5 ${
            dragOverTarget === 'egyugyu'
              ? 'border-[#C2592B] bg-[#FFF6F0]'
              : selectedWord
              ? 'border-[#D99A7E] bg-[#FFFEFA] hover:border-[#C2592B] hover:bg-[#FFF9F5] cursor-pointer'
              : 'border-[#D5DEC8] bg-[#FFFEFA]'
          }`}
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#EAEFE1] pb-3">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[#E1E7D8] bg-[#F6F4EA] lg:h-16 lg:w-16">
                <StorybookImage
                  src={ARTWORK_ASSETS.ravenMeat}
                  alt="Fekete holló"
                  className="h-full w-full object-cover"
                  fallbackTitle="Holló"
                />
              </div>
              <h2 className="font-display text-2xl font-bold tracking-wide text-[#243025] lg:text-3xl">
                EGYÜGYŰ
              </h2>
            </div>

            {selectedWord && (
              <span className="text-sm font-semibold text-[#9A4723] lg:text-base">
                Ide teszem
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-wrap content-start gap-2.5 pt-3.5 lg:gap-3">
            {egyugyuWords.length > 0 ? (
              egyugyuWords.map((word) => renderWordCard(word, true))
            ) : (
              <p className="m-auto text-center text-base font-medium text-[#707F72] lg:text-lg">
                Húzd vagy koppints ide az együgyű jelentésű szavakkal!
              </p>
            )}
          </div>
        </div>
      </div>

      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />
    </div>
  );
}
