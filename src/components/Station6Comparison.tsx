import {useState} from 'react';
import {AlertCircle, CheckCircle2, Hand, X} from 'lucide-react';
import {ARTWORK_ASSETS} from '../data/stations';
import {
  STATION6_CARD_MAP,
  STATION6_CARDS,
  STATION6_INSTRUCTION,
  STATION6_SUBTITLE,
  Station6Category,
} from '../data/station6Comparison';
import {StationProgress} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface Station6ComparisonProps {
  progress: StationProgress;
  onPlaceCard: (cardId: string, target: Station6Category | null) => void;
}

interface BucketConfig {
  id: Station6Category;
  title: string;
  image: string;
  imageAlt: string;
  fallbackTitle: string;
  emptyHint: string;
}

const BUCKETS: BucketConfig[] = [
  {
    id: 'aesop',
    title: 'AISZÓPOSZ MESÉJE',
    image: ARTWORK_ASSETS.ravenMeat,
    imageAlt: 'Fekete holló, amelynek hús van a csőrében',
    fallbackTitle: 'Holló hússal',
    emptyHint: 'Húzd vagy tedd ide Aiszóposz meséjének állításait!',
  },
  {
    id: 'both',
    title: 'MINDKÉT MESE',
    image: ARTWORK_ASSETS.foxAndRavenPair,
    imageAlt: 'Vörös róka és fekete holló együtt',
    fallbackTitle: 'Róka és holló',
    emptyHint: 'Húzd vagy tedd ide a közös állításokat!',
  },
  {
    id: 'lafontaine',
    title: 'LA FONTAINE MESÉJE',
    image: ARTWORK_ASSETS.ravenCheese,
    imageAlt: 'Fekete holló, amelynek sajt van a csőrében',
    fallbackTitle: 'Holló sajttal',
    emptyHint: 'Húzd vagy tedd ide La Fontaine meséjének állításait!',
  },
];

export function Station6Comparison({
  progress,
  onPlaceCard,
}: Station6ComparisonProps) {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [dragOverTarget, setDragOverTarget] = useState<
    Station6Category | 'bank' | null
  >(null);

  const cardOrder =
    Array.isArray(progress.answers.order) &&
    progress.answers.order.length === STATION6_CARDS.length
      ? (progress.answers.order as string[])
      : STATION6_CARDS.map((c) => c.id);

  const placements =
    (progress.answers.placements as Record<string, Station6Category>) ?? {};

  const lastCheckedScore =
    typeof progress.answers.lastCheckedScore === 'number'
      ? progress.answers.lastCheckedScore
      : null;

  const showResultSummary =
    progress.checkStatus !== 'idle' && lastCheckedScore !== null;

  const bankCards = cardOrder
    .filter((id) => !placements[id])
    .map((id) => STATION6_CARD_MAP[id])
    .filter(Boolean);

  const handleCardClick = (e: React.MouseEvent, cardId: string) => {
    e.stopPropagation();
    if (progress.itemResults[cardId] === 'correct') {
      return;
    }
    setSelectedCardId((prev) => (prev === cardId ? null : cardId));
  };

  const handleBucketClick = (target: Station6Category | null) => {
    if (!selectedCardId) return;
    if (progress.itemResults[selectedCardId] === 'correct') {
      setSelectedCardId(null);
      return;
    }
    onPlaceCard(selectedCardId, target);
    setSelectedCardId(null);
  };

  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    if (progress.itemResults[cardId] === 'correct') {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', cardId);
    e.dataTransfer.effectAllowed = 'move';
    setSelectedCardId(null);
  };

  const handleDragOver = (
    e: React.DragEvent,
    target: Station6Category | 'bank'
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
    target: Station6Category | null
  ) => {
    e.preventDefault();
    setDragOverTarget(null);
    const cardId = e.dataTransfer.getData('text/plain');
    if (
      cardId &&
      STATION6_CARD_MAP[cardId] &&
      progress.itemResults[cardId] !== 'correct'
    ) {
      onPlaceCard(cardId, target);
      setSelectedCardId(null);
    }
  };

  const selectedCard = selectedCardId
    ? STATION6_CARD_MAP[selectedCardId]
    : undefined;

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 pb-1">
      {/* Kompakt alcím + utasítás + csak ellenőrzés után megjelenő eredmény */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-5 py-2.5 shadow-xs">
        <div className="flex flex-col gap-0.5">
          <p className="font-display text-sm font-bold text-[#9A4723] lg:text-base">
            {STATION6_SUBTITLE}
          </p>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-lg font-bold text-[#243025] lg:text-xl">
              {STATION6_INSTRUCTION}
            </p>
            {selectedCard && (
              <span className="flex items-center gap-1.5 text-sm font-semibold text-[#9A4723] lg:text-base">
                <Hand className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Kiválasztva: „{selectedCard.text}” – koppints a célterületre!
                </span>
              </span>
            )}
          </div>
        </div>

        {showResultSummary && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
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
              Helyes válaszok: {lastCheckedScore}/12
            </span>
          </div>
        )}
      </div>

      {/* 12 kártya véletlenszerű sorrendben a három gyűjtőterület fölött */}
      <div
        role="region"
        aria-label="Kártyák tálcája"
        onDragOver={(e) => handleDragOver(e, 'bank')}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, null)}
        onClick={() => {
          if (selectedCardId && placements[selectedCardId]) {
            handleBucketClick(null);
          }
        }}
        className={`flex min-h-[76px] shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-2.5 transition-colors duration-150 ${
          dragOverTarget === 'bank'
            ? 'border-[#C2592B] bg-[#FFF8F4]'
            : selectedCardId && placements[selectedCardId]
            ? 'border-[#D99A7E] bg-[#FAF8F0] hover:border-[#C2592B] cursor-pointer'
            : 'border-[#CED8C0] bg-[#FAF8F0]'
        }`}
      >
        {bankCards.length > 0 ? (
          <div className="flex w-full flex-wrap items-center justify-center gap-2 lg:gap-2.5">
            {bankCards.map((card) => {
              const isSelected = selectedCardId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  draggable
                  onDragStart={(e) => handleDragStart(e, card.id)}
                  onClick={(e) => handleCardClick(e, card.id)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[44px] max-w-full items-center rounded-xl border-2 px-3.5 py-1.5 text-left text-base font-semibold leading-snug shadow-xs transition-all duration-150 select-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:px-4 lg:text-[17px] ${
                    isSelected
                      ? 'border-[#C2592B] bg-[#FFF1E8] text-[#243025] ring-3 ring-[#C2592B]/25'
                      : 'border-[#C8D3BA] bg-[#FFFEFA] text-[#243025] hover:border-[#C2592B] hover:bg-[#FFF9F4]'
                  }`}
                >
                  <span>{card.text}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-base font-semibold text-[#48574A] lg:text-lg">
            {progress.checkStatus === 'correct'
              ? 'Minden kártya a megfelelő helyre került!'
              : 'Minden kártyát elhelyeztél. Nyomd meg az Ellenőrzés gombot!'}
          </p>
        )}
      </div>

      {/* Három egyforma méretű gyűjtőterület egymás mellett */}
      <div className="grid flex-1 grid-cols-1 gap-3.5 md:grid-cols-3 lg:gap-4">
        {BUCKETS.map((bucket) => {
          const bucketCards = cardOrder
            .filter((id) => placements[id] === bucket.id)
            .map((id) => STATION6_CARD_MAP[id])
            .filter(Boolean);

          const isDragActive = dragOverTarget === bucket.id;
          const canDropClick = Boolean(selectedCardId);

          return (
            <div
              key={bucket.id}
              role="region"
              aria-label={`${bucket.title} gyűjtőterület`}
              onDragOver={(e) => handleDragOver(e, bucket.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, bucket.id)}
              onClick={() => handleBucketClick(bucket.id)}
              className={`flex min-h-[190px] flex-col rounded-3xl border-2 p-3.5 shadow-xs transition-colors duration-150 lg:p-4 ${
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
                  <h2 className="font-display text-lg font-bold leading-tight tracking-wide text-[#243025] lg:text-xl">
                    {bucket.title}
                  </h2>
                </div>

                {canDropClick && (
                  <span className="shrink-0 text-xs font-semibold text-[#9A4723] lg:text-sm">
                    Ide teszem
                  </span>
                )}
              </div>

              {/* Elhelyezett kártyák */}
              <div className="flex flex-1 flex-col gap-2 pt-3">
                {bucketCards.length > 0 ? (
                  bucketCards.map((card) => {
                    const evalState = progress.itemResults[card.id];
                    const isCorrect = evalState === 'correct';
                    const isWrong = evalState === 'needs_fix';
                    const isSelected = selectedCardId === card.id;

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
                        key={card.id}
                        draggable={!isCorrect}
                        onDragStart={(e) => handleDragStart(e, card.id)}
                        className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-1.5 shadow-xs transition-all duration-150 select-none ${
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
                          onClick={(e) => handleCardClick(e, card.id)}
                          className={`flex min-w-0 flex-1 items-center gap-2 py-0.5 text-left text-base font-semibold leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:text-[17px] ${
                            isCorrect ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span className="flex-1">{card.text}</span>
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
                                onPlaceCard(card.id, null);
                                if (selectedCardId === card.id) {
                                  setSelectedCardId(null);
                                }
                              }}
                              aria-label={`„${card.text}” visszavétele a tálcára`}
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
