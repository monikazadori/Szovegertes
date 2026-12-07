import {useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Hand,
  MessageCircle,
  X,
} from 'lucide-react';
import {ARTWORK_ASSETS} from '../data/stations';
import {
  STATION7_DISCUSSION_QUESTIONS,
  STATION7_INSTRUCTION,
  STATION7_TRAIT_MAP,
  STATION7_TRAITS,
  Station7Category,
} from '../data/station7Traits';
import {StationProgress} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface Station7TraitsProps {
  progress: StationProgress;
  onPlaceTrait: (traitId: string, target: Station7Category | null) => void;
}

interface TraitBucketConfig {
  id: Station7Category;
  title: string;
  image: string;
  imageAlt: string;
  fallbackTitle: string;
  emptyHint: string;
}

const TRAIT_BUCKETS: TraitBucketConfig[] = [
  {
    id: 'hollo',
    title: 'A HOLLÓ',
    image: ARTWORK_ASSETS.ravenMeat,
    imageAlt: 'Fekete holló',
    fallbackTitle: 'Holló',
    emptyHint: 'Húzd vagy tedd ide a holló tulajdonságait!',
  },
  {
    id: 'roka',
    title: 'A RÓKA',
    image: ARTWORK_ASSETS.fox,
    imageAlt: 'Vörös róka',
    fallbackTitle: 'Róka',
    emptyHint: 'Húzd vagy tedd ide a róka tulajdonságait!',
  },
  {
    id: 'egyik_sem',
    title: 'EGYIK SEM',
    image: ARTWORK_ASSETS.questionMark,
    imageAlt: 'Akvarell kérdőjel',
    fallbackTitle: 'Kérdőjel',
    emptyHint: 'Húzd vagy tedd ide, ami egyik szereplőre sem igaz!',
  },
];

export function Station7Traits({progress, onPlaceTrait}: Station7TraitsProps) {
  const [selectedTraitId, setSelectedTraitId] = useState<string | null>(null);
  const [dragOverTarget, setDragOverTarget] = useState<
    Station7Category | 'bank' | null
  >(null);

  const traitOrder =
    Array.isArray(progress.answers.order) &&
    progress.answers.order.length === STATION7_TRAITS.length
      ? (progress.answers.order as string[])
      : STATION7_TRAITS.map((t) => t.id);

  const placements =
    (progress.answers.placements as Record<string, Station7Category>) ?? {};

  const lastCheckedScore =
    typeof progress.answers.lastCheckedScore === 'number'
      ? progress.answers.lastCheckedScore
      : null;

  const showResultSummary =
    progress.checkStatus !== 'idle' && lastCheckedScore !== null;

  const isSolved = progress.checkStatus === 'correct';

  const bankTraits = traitOrder
    .filter((id) => !placements[id])
    .map((id) => STATION7_TRAIT_MAP[id])
    .filter(Boolean);

  const handleCardClick = (e: React.MouseEvent, traitId: string) => {
    e.stopPropagation();
    if (progress.itemResults[traitId] === 'correct') {
      return;
    }
    setSelectedTraitId((prev) => (prev === traitId ? null : traitId));
  };

  const handleBucketClick = (target: Station7Category | null) => {
    if (!selectedTraitId) return;
    if (progress.itemResults[selectedTraitId] === 'correct') {
      setSelectedTraitId(null);
      return;
    }
    onPlaceTrait(selectedTraitId, target);
    setSelectedTraitId(null);
  };

  const handleDragStart = (e: React.DragEvent, traitId: string) => {
    if (progress.itemResults[traitId] === 'correct') {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', traitId);
    e.dataTransfer.effectAllowed = 'move';
    setSelectedTraitId(null);
  };

  const handleDragOver = (
    e: React.DragEvent,
    target: Station7Category | 'bank'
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
    target: Station7Category | null
  ) => {
    e.preventDefault();
    setDragOverTarget(null);
    const traitId = e.dataTransfer.getData('text/plain');
    if (
      traitId &&
      STATION7_TRAIT_MAP[traitId] &&
      progress.itemResults[traitId] !== 'correct'
    ) {
      onPlaceTrait(traitId, target);
      setSelectedTraitId(null);
    }
  };

  const selectedTrait = selectedTraitId
    ? STATION7_TRAIT_MAP[selectedTraitId]
    : undefined;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 pb-1">
      {/* Utasítás + csak ellenőrzés után megjelenő eredmény */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-5 py-2.5 shadow-xs">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="text-lg font-bold text-[#243025] lg:text-xl">
            {STATION7_INSTRUCTION}
          </p>
          {selectedTrait && (
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#9A4723] lg:text-base">
              <Hand className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Kiválasztva: „{selectedTrait.text}” – koppints a célterületre!
              </span>
            </span>
          )}
        </div>

        {showResultSummary && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {progress.feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-1 text-sm font-semibold lg:text-base ${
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
              Helyes válaszok: {lastCheckedScore}/10
            </span>
          </div>
        )}
      </div>

      {/* Felső sáv: megoldás előtt a 10 összekevert kártya, hibátlan megoldás után a 2 szóbeli kérdés */}
      {isSolved ? (
        <section
          aria-label="Szóbeli gondolkodtató kérdések"
          className="shrink-0 rounded-2xl border-2 border-[#BBD8C5] bg-[#F4FBF6] px-5 py-3 shadow-xs"
        >
          <div className="mb-2 flex items-center gap-2 text-[#1E6B40]">
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold lg:text-xl">
              Beszélgessetek róla! (Szóbeli kérdések)
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-4">
            {STATION7_DISCUSSION_QUESTIONS.map((question, idx) => (
              <div
                key={question}
                className="flex items-center gap-2.5 rounded-xl border border-[#CBE2D2] bg-[#FFFEFA] px-4 py-2 text-base font-semibold text-[#243025] lg:text-lg"
              >
                <span className="font-display font-bold text-[#9A4723] tabular-nums">
                  {idx + 1}.
                </span>
                <span>{question}</span>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div
          role="region"
          aria-label="Tulajdonságkártyák tálcája"
          onDragOver={(e) => handleDragOver(e, 'bank')}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, null)}
          onClick={() => {
            if (selectedTraitId && placements[selectedTraitId]) {
              handleBucketClick(null);
            }
          }}
          className={`flex min-h-[76px] shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-2.5 transition-colors duration-150 ${
            dragOverTarget === 'bank'
              ? 'border-[#C2592B] bg-[#FFF8F4]'
              : selectedTraitId && placements[selectedTraitId]
              ? 'border-[#D99A7E] bg-[#FAF8F0] hover:border-[#C2592B] cursor-pointer'
              : 'border-[#CED8C0] bg-[#FAF8F0]'
          }`}
        >
          {bankTraits.length > 0 ? (
            <div className="flex w-full flex-wrap items-center justify-center gap-2.5 lg:gap-3">
              {bankTraits.map((trait) => {
                const isSelected = selectedTraitId === trait.id;
                return (
                  <button
                    key={trait.id}
                    type="button"
                    draggable
                    onDragStart={(e) => handleDragStart(e, trait.id)}
                    onClick={(e) => handleCardClick(e, trait.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[46px] items-center rounded-xl border-2 px-4 py-1.5 text-lg font-semibold shadow-xs transition-all duration-150 select-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:px-5 lg:text-xl ${
                      isSelected
                        ? 'border-[#C2592B] bg-[#FFF1E8] text-[#243025] ring-3 ring-[#C2592B]/25'
                        : 'border-[#C8D3BA] bg-[#FFFEFA] text-[#243025] hover:border-[#C2592B] hover:bg-[#FFF9F4]'
                    }`}
                  >
                    <span>{trait.text}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-base font-semibold text-[#48574A] lg:text-lg">
              Minden tulajdonságot elhelyeztél. Nyomd meg az Ellenőrzés gombot!
            </p>
          )}
        </div>
      )}

      {/* Három egyforma méretű gyűjtőterület egymás mellett */}
      <div className="grid flex-1 grid-cols-1 gap-3.5 md:grid-cols-3 lg:gap-4">
        {TRAIT_BUCKETS.map((bucket) => {
          const bucketTraits = traitOrder
            .filter((id) => placements[id] === bucket.id)
            .map((id) => STATION7_TRAIT_MAP[id])
            .filter(Boolean);

          const isDragActive = dragOverTarget === bucket.id;
          const canDropClick = Boolean(selectedTraitId);

          return (
            <div
              key={bucket.id}
              role="region"
              aria-label={`${bucket.title} gyűjtőterület`}
              onDragOver={(e) => handleDragOver(e, bucket.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, bucket.id)}
              onClick={() => handleBucketClick(bucket.id)}
              className={`flex min-h-[180px] flex-col rounded-3xl border-2 p-3.5 shadow-xs transition-colors duration-150 lg:p-4 ${
                isDragActive
                  ? 'border-[#C2592B] bg-[#FFF6F0]'
                  : canDropClick
                  ? 'border-[#D99A7E] bg-[#FFFEFA] hover:border-[#C2592B] hover:bg-[#FFF9F5] cursor-pointer'
                  : 'border-[#D5DEC8] bg-[#FFFEFA]'
              }`}
            >
              {/* Gyűjtőterület fejléce kis akvarell illusztrációval */}
              <div className="flex shrink-0 items-center justify-between gap-2.5 border-b border-[#EAEFE1] pb-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-13 w-13 shrink-0 overflow-hidden rounded-xl border border-[#E1E7D8] bg-[#F6F4EA] lg:h-14 lg:w-14">
                    <StorybookImage
                      src={bucket.image}
                      alt={bucket.imageAlt}
                      className="h-full w-full object-cover"
                      fallbackTitle={bucket.fallbackTitle}
                    />
                  </div>
                  <h2 className="font-display text-xl font-bold leading-tight tracking-wide text-[#243025] lg:text-2xl">
                    {bucket.title}
                  </h2>
                </div>

                {canDropClick && (
                  <span className="shrink-0 text-xs font-semibold text-[#9A4723] lg:text-sm">
                    Ide teszem
                  </span>
                )}
              </div>

              {/* Elhelyezett tulajdonságkártyák */}
              <div className="flex flex-1 flex-col gap-2 pt-3">
                {bucketTraits.length > 0 ? (
                  bucketTraits.map((trait) => {
                    const evalState = progress.itemResults[trait.id];
                    const isCorrect = evalState === 'correct';
                    const isWrong = evalState === 'needs_fix';
                    const isSelected = selectedTraitId === trait.id;

                    let cardClasses =
                      'border-[#C8D3BA] bg-[#FAF8F2] text-[#243025] hover:border-[#C2592B] hover:bg-[#FFF9F4]';

                    if (isCorrect) {
                      cardClasses =
                        'border-[#1E6B40] bg-[#E6F5EC] text-[#144D2D]';
                    } else if (isWrong) {
                      cardClasses =
                        'border-[#B53030] bg-[#FCEAEA] text-[#8F1F1F] hover:border-[#992525]';
                    } else if (isSelected) {
                      cardClasses =
                        'border-[#C2592B] bg-[#FFF1E8] text-[#243025] ring-3 ring-[#C2592B]/25';
                    }

                    return (
                      <div
                        key={trait.id}
                        draggable={!isCorrect}
                        onDragStart={(e) => handleDragStart(e, trait.id)}
                        className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-1.5 shadow-xs transition-all duration-150 select-none ${
                          isCorrect
                            ? 'cursor-default'
                            : 'cursor-grab active:cursor-grabbing'
                        } ${cardClasses}`}
                      >
                        <button
                          type="button"
                          disabled={isCorrect}
                          aria-pressed={isSelected}
                          aria-disabled={isCorrect}
                          onClick={(e) => handleCardClick(e, trait.id)}
                          className={`flex min-w-0 flex-1 items-center gap-2 py-0.5 text-left text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:text-xl ${
                            isCorrect ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span className="flex-1">{trait.text}</span>
                        </button>

                        <div className="flex shrink-0 items-center gap-1">
                          {isCorrect && (
                            <CheckCircle2
                              className="h-5 w-5 text-[#1E6B40]"
                              aria-hidden="true"
                            />
                          )}
                          {isWrong && (
                            <AlertCircle
                              className="h-5 w-5 text-[#B53030]"
                              aria-hidden="true"
                            />
                          )}
                          {!isCorrect && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onPlaceTrait(trait.id, null);
                                if (selectedTraitId === trait.id) {
                                  setSelectedTraitId(null);
                                }
                              }}
                              aria-label={`„${trait.text}” visszavétele a tálcára`}
                              title="Visszahelyezés a tálcára"
                              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#DCE3D1] bg-[#FFFEFA] text-[#5B6B5C] transition-colors hover:border-[#C2592B] hover:bg-[#FFF1E8] hover:text-[#9A4723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="m-auto px-2 text-center text-sm font-medium text-[#707F72] lg:text-base">
                    {bucket.emptyHint}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
