import {useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  GripVertical,
  Hand,
  X,
} from 'lucide-react';
import {ARTWORK_ASSETS} from '../data/stations';
import {
  STATION5_EVENTS,
  STATION5_INSTRUCTION,
  STATION5_OBSERVATION_PROMPT,
  STATION5_SUBTITLE,
  STATION5_TASK_TITLE,
  Station5EventCard,
} from '../data/station5LaFontaineFable';
import {StationProgress} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface Station5VerseFableProps {
  progress: StationProgress;
  onPlaceEvent: (eventId: number, targetSlotIndex: number | null) => void;
}

const EVENT_BY_ID = new Map<number, Station5EventCard>(
  STATION5_EVENTS.map((ev) => [ev.id, ev])
);

export function Station5VerseFable({
  progress,
  onPlaceEvent,
}: Station5VerseFableProps) {
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);
  const [dragOverTarget, setDragOverTarget] = useState<number | 'tray' | null>(
    null
  );

  const eventOrder =
    Array.isArray(progress.answers.order) &&
    progress.answers.order.length === STATION5_EVENTS.length
      ? (progress.answers.order as number[])
      : STATION5_EVENTS.map((e) => e.id);

  const slots: (number | null)[] =
    Array.isArray(progress.answers.slots) &&
    progress.answers.slots.length === STATION5_EVENTS.length
      ? (progress.answers.slots as (number | null)[])
      : [null, null, null, null, null, null];

  const placedSet = new Set<number>(
    slots.filter((id): id is number => typeof id === 'number')
  );

  const unplacedEvents = eventOrder
    .filter((id) => !placedSet.has(id))
    .map((id) => EVENT_BY_ID.get(id))
    .filter((ev): ev is Station5EventCard => Boolean(ev));

  const lastCheckedScore =
    typeof progress.answers.lastCheckedScore === 'number'
      ? progress.answers.lastCheckedScore
      : null;

  const showResultSummary =
    progress.checkStatus !== 'idle' && lastCheckedScore !== null;

  const isEventLocked = (eventId: number) => {
    const slotIdx = slots.indexOf(eventId);
    return (
      slotIdx !== -1 && progress.itemResults[String(slotIdx)] === 'correct'
    );
  };

  const handleTrayCardClick = (e: React.MouseEvent, eventId: number) => {
    e.stopPropagation();
    setSelectedEventId((prev) => (prev === eventId ? null : eventId));
  };

  const handleSlotClick = (slotIdx: number) => {
    const slotKey = String(slotIdx);
    const isSlotLocked = progress.itemResults[slotKey] === 'correct';
    if (isSlotLocked) {
      return;
    }

    const occupantId = slots[slotIdx];

    if (selectedEventId !== null) {
      if (isEventLocked(selectedEventId)) {
        setSelectedEventId(null);
        return;
      }
      if (occupantId === selectedEventId) {
        setSelectedEventId(null);
        return;
      }
      onPlaceEvent(selectedEventId, slotIdx);
      setSelectedEventId(null);
      return;
    }

    if (occupantId !== null) {
      setSelectedEventId(occupantId);
    }
  };

  const handleTrayAreaClick = () => {
    if (selectedEventId === null) return;
    if (placedSet.has(selectedEventId) && !isEventLocked(selectedEventId)) {
      onPlaceEvent(selectedEventId, null);
    }
    setSelectedEventId(null);
  };

  const handleDragStart = (e: React.DragEvent, eventId: number) => {
    if (isEventLocked(eventId)) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('text/plain', String(eventId));
    e.dataTransfer.effectAllowed = 'move';
    setSelectedEventId(null);
  };

  const handleDragOverSlot = (e: React.DragEvent, slotIdx: number) => {
    if (progress.itemResults[String(slotIdx)] === 'correct') {
      return;
    }
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverTarget !== slotIdx) {
      setDragOverTarget(slotIdx);
    }
  };

  const handleDragOverTray = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverTarget !== 'tray') {
      setDragOverTarget('tray');
    }
  };

  const handleDragLeave = () => {
    setDragOverTarget(null);
  };

  const handleDropOnSlot = (e: React.DragEvent, slotIdx: number) => {
    e.preventDefault();
    setDragOverTarget(null);
    if (progress.itemResults[String(slotIdx)] === 'correct') {
      return;
    }
    const rawId = Number(e.dataTransfer.getData('text/plain'));
    if (!Number.isInteger(rawId) || !EVENT_BY_ID.has(rawId)) return;
    if (isEventLocked(rawId)) return;
    onPlaceEvent(rawId, slotIdx);
    setSelectedEventId(null);
  };

  const handleDropOnTray = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverTarget(null);
    const rawId = Number(e.dataTransfer.getData('text/plain'));
    if (!Number.isInteger(rawId) || !EVENT_BY_ID.has(rawId)) return;
    if (isEventLocked(rawId)) return;
    onPlaceEvent(rawId, null);
    setSelectedEventId(null);
  };

  const selectedIsPlaced =
    selectedEventId !== null && placedSet.has(selectedEventId);

  return (
    <div className="flex flex-col gap-2.5 pb-1">
      {/* Kompakt bevezető sáv: holló sajttal + róka alatta, alcím és megfigyelési szempont */}
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-4 py-2 shadow-xs sm:flex-row lg:px-5 lg:py-2.5">
        <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#E5EAD9] bg-[#F6F4EA] lg:h-22 lg:w-30">
          <StorybookImage
            src={ARTWORK_ASSETS.lafontaineTreeRavenCheeseFox}
            alt="Fa ágán ülő fekete holló csőrében sajttal, alatta a figyelő vörös rókával"
            className="h-full w-full object-cover"
            fallbackTitle="A holló és a róka"
          />
        </div>

        <div className="flex-1 text-center sm:text-left">
          <h2 className="font-display text-lg font-bold text-[#9A4723] lg:text-xl">
            {STATION5_SUBTITLE}
          </h2>
          <p className="mt-0.5 flex flex-wrap items-center justify-center gap-2 text-base font-medium text-[#2F3B30] sm:justify-start lg:text-lg">
            <Eye
              className="h-5 w-5 shrink-0 text-[#C2592B]"
              aria-hidden="true"
            />
            <span>{STATION5_OBSERVATION_PROMPT}</span>
          </p>
        </div>
      </div>

      {/* Feladat utasítás + visszajelzés / pontszám (csak Ellenőrzés után) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-5 py-2 shadow-xs">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-lg font-bold text-[#9A4723] lg:text-xl">
            {STATION5_TASK_TITLE}
          </span>
          <p className="text-lg font-bold text-[#243025] lg:text-xl">
            {STATION5_INSTRUCTION}
          </p>
          {selectedEventId !== null && (
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#9A4723] lg:text-base">
              <Hand className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Kiválasztva – kattints egy sorszámozott helyre
                {selectedIsPlaced ? ' vagy a bal oldalra' : ''}!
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
              Helyes válaszok: {lastCheckedScore}/6
            </span>
          </div>
        )}
      </div>

      {/* Két oszlop: bal oldalon a 6 összekevert mondatkártya, jobb oldalon a 6 számozott hely */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        {/* Bal oszlop: Összekevert mondatkártyák */}
        <div
          role="region"
          aria-label="Összekevert mondatkártyák"
          onDragOver={handleDragOverTray}
          onDragLeave={handleDragLeave}
          onDrop={handleDropOnTray}
          onClick={handleTrayAreaClick}
          className={`flex flex-col rounded-3xl border-2 p-4 shadow-xs transition-colors duration-150 ${
            dragOverTarget === 'tray'
              ? 'border-[#C2592B] bg-[#FFF7F1]'
              : selectedIsPlaced
              ? 'border-[#D99A7E] bg-[#FAF8F0] hover:border-[#C2592B]'
              : 'border-[#DDE4D3] bg-[#FAF8F0]'
          }`}
        >
          <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#E6EBD9] pb-2">
            <h3 className="font-display text-lg font-bold text-[#243025] lg:text-xl">
              Összekevert mondatkártyák
            </h3>
            {selectedIsPlaced && (
              <span className="text-sm font-semibold text-[#9A4723]">
                Kattints ide a visszavételhez
              </span>
            )}
          </div>

          {unplacedEvents.length > 0 ? (
            <div className="flex flex-1 flex-col justify-center gap-2.5">
              {unplacedEvents.map((ev) => {
                const isSelected = selectedEventId === ev.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    draggable
                    onDragStart={(e) => handleDragStart(e, ev.id)}
                    onClick={(e) => handleTrayCardClick(e, ev.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[54px] w-full items-center gap-3 rounded-2xl border-2 px-4 py-2.5 text-left shadow-xs transition-all duration-150 select-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${
                      isSelected
                        ? 'border-[#C2592B] bg-[#FFF1E8] text-[#243025] ring-3 ring-[#C2592B]/25'
                        : 'border-[#CBD6BE] bg-[#FFFEFA] text-[#243025] hover:border-[#C2592B] hover:bg-[#FFF9F4]'
                    }`}
                  >
                    <GripVertical
                      className="h-5 w-5 shrink-0 text-[#8D9A89]"
                      aria-hidden="true"
                    />
                    <span className="text-base font-semibold leading-snug lg:text-[17px]">
                      {ev.text}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D3DCC6] bg-[#FFFEFA]/70 p-6 text-center">
              <p className="text-base font-semibold text-[#48574A] lg:text-lg">
                {progress.checkStatus === 'correct'
                  ? 'Minden mondatkártya a helyére került!'
                  : 'Minden mondatkártyát elhelyeztél a sorrendben. Nyomd meg az Ellenőrzés gombot!'}
              </p>
            </div>
          )}
        </div>

        {/* Jobb oszlop: 6 számozott hely egymás alatt */}
        <div
          role="region"
          aria-label="Számozott eseménysorrend"
          className="flex flex-col rounded-3xl border-2 border-[#DDE4D3] bg-[#FFFEFA] p-4 shadow-xs"
        >
          <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#E6EBD9] pb-2">
            <h3 className="font-display text-lg font-bold text-[#243025] lg:text-xl">
              Az események időrendje
            </h3>
            <span className="text-sm font-medium text-[#5A6A5B]">
              1. → 6.
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-2">
            {slots.map((placedId, slotIdx) => {
              const slotKey = String(slotIdx);
              const evalState = progress.itemResults[slotKey];
              const isCorrect = evalState === 'correct';
              const needsFix =
                progress.checkStatus !== 'idle' && evalState === 'needs_fix';
              const placedEvent =
                placedId !== null ? EVENT_BY_ID.get(placedId) : undefined;
              const isSelected =
                placedId !== null && selectedEventId === placedId;
              const isDragTarget = dragOverTarget === slotIdx;

              let slotClasses =
                'border-dashed border-[#CBD5BF] bg-[#FAF8F2] hover:border-[#C2592B]';

              if (isDragTarget && !isCorrect) {
                slotClasses = 'border-solid border-[#C2592B] bg-[#FFF2E8]';
              } else if (isCorrect) {
                slotClasses =
                  'border-solid border-[#1E6B40] bg-[#E8F6EE] text-[#144D2D]';
              } else if (needsFix) {
                slotClasses =
                  'border-solid border-[#B53030] bg-[#FCEAEA] text-[#8F1F1F]';
              } else if (isSelected) {
                slotClasses =
                  'border-solid border-[#C2592B] bg-[#FFF1E8] ring-3 ring-[#C2592B]/25';
              } else if (placedEvent) {
                slotClasses =
                  'border-solid border-[#C6D1B8] bg-[#FFFEFA] hover:border-[#C2592B]';
              } else if (selectedEventId !== null) {
                slotClasses =
                  'border-dashed border-[#D99A7E] bg-[#FFF9F4] hover:border-[#C2592B]';
              }

              return (
                <div
                  key={slotIdx}
                  draggable={Boolean(placedEvent) && !isCorrect}
                  onDragStart={(e) => {
                    if (placedEvent && !isCorrect) {
                      handleDragStart(e, placedEvent.id);
                    } else {
                      e.preventDefault();
                    }
                  }}
                  onDragOver={(e) => handleDragOverSlot(e, slotIdx)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDropOnSlot(e, slotIdx)}
                  className={`flex min-h-[54px] items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-1.5 transition-all duration-150 select-none ${
                    isCorrect
                      ? 'cursor-default'
                      : placedEvent
                      ? 'cursor-grab active:cursor-grabbing'
                      : 'cursor-pointer'
                  } ${slotClasses}`}
                >
                  <button
                    type="button"
                    disabled={isCorrect}
                    aria-label={`${slotIdx + 1}. hely${
                      placedEvent ? `: ${placedEvent.text}` : ', üres'
                    }`}
                    onClick={() => handleSlotClick(slotIdx)}
                    className={`flex min-w-0 flex-1 items-center gap-3 py-0.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] rounded-xl ${
                      isCorrect ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold tabular-nums ${
                        isCorrect
                          ? 'bg-[#1E6B40] text-white'
                          : needsFix
                          ? 'bg-[#B53030] text-white'
                          : placedEvent
                          ? 'bg-[#C2592B] text-white'
                          : 'bg-[#EAEFE1] text-[#5B6B5C]'
                      }`}
                    >
                      {slotIdx + 1}.
                    </span>

                    {placedEvent ? (
                      <span className="text-base font-semibold leading-snug lg:text-[17px]">
                        {placedEvent.text}
                      </span>
                    ) : (
                      <span className="text-sm font-medium text-[#738274] lg:text-base">
                        {selectedEventId !== null
                          ? 'Kattints ide az elhelyezéshez!'
                          : 'Húzd vagy tedd ide a megfelelő mondatot!'}
                      </span>
                    )}
                  </button>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {isCorrect && (
                      <CheckCircle2
                        className="h-5 w-5 text-[#1E6B40]"
                        aria-hidden="true"
                      />
                    )}
                    {needsFix && (
                      <AlertCircle
                        className="h-5 w-5 text-[#B53030]"
                        aria-hidden="true"
                      />
                    )}
                    {placedEvent && !isCorrect && (
                      <button
                        type="button"
                        onClick={() => {
                          onPlaceEvent(placedEvent.id, null);
                          if (selectedEventId === placedEvent.id) {
                            setSelectedEventId(null);
                          }
                        }}
                        aria-label={`„${placedEvent.text}” visszavétele a bal oldalra`}
                        title="Visszahelyezés a bal oldalra"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE3D1] bg-[#FAF8F0] text-[#5B6B5C] transition-colors hover:border-[#C2592B] hover:bg-[#FFF1E8] hover:text-[#9A4723] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
