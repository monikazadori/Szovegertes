import {useEffect} from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Compass,
  Feather,
  Home,
  X,
} from 'lucide-react';
import {EXTRA_QUEST_TITLE} from '../data/extraPoem';
import {ARTWORK_ASSETS, STATIONS} from '../data/stations';
import {ActiveView, InvestigationState, StationId, StationMeta} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface StationMenuModalProps {
  isOpen: boolean;
  currentView: ActiveView;
  stationsState: InvestigationState['stations'];
  onClose: () => void;
  onGoHome: () => void;
  onSelectStation: (id: StationId) => void;
  onOpenExtraQuest: () => void;
}

function getStationThumbnail(station: StationMeta): string {
  switch (station.artwork) {
    case 'raven_meat':
      return ARTWORK_ASSETS.ravenMeat;
    case 'raven_cheese':
      return ARTWORK_ASSETS.ravenCheese;
    case 'compare_ravens':
      return ARTWORK_ASSETS.ravenCheese;
    case 'hero_scene':
      return ARTWORK_ASSETS.heroScene;
    case 'fox':
    default:
      return ARTWORK_ASSETS.fox;
  }
}

export function StationMenuModal({
  isOpen,
  currentView,
  stationsState,
  onClose,
  onGoHome,
  onSelectStation,
  onOpenExtraQuest,
}: StationMenuModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="station-menu-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1F2920]/45 p-4 backdrop-blur-xs lg:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-[1160px] flex-col overflow-hidden rounded-3xl border border-[#D8E0CD] bg-[#FAF7EE] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fejléc */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E1E7D8] bg-[#FFFEFA] px-6 py-4">
          <div className="flex items-center gap-3">
            <Compass className="h-6 w-6 text-[#C2592B]" aria-hidden="true" />
            <div>
              <h2
                id="station-menu-title"
                className="font-display text-xl font-semibold text-[#243025] lg:text-2xl"
              >
                Állomásválasztó
              </h2>
              <p className="text-sm text-[#546355]">
                Válaszd ki bármelyik állomást a nyomozás folytatásához!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                onGoHome();
                onClose();
              }}
              className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${
                currentView === 'home'
                  ? 'border-[#C2592B] bg-[#C2592B] text-white'
                  : 'border-[#D4DEC8] bg-[#F4F6EE] text-[#243025] hover:bg-[#EAEFE1]'
              }`}
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Kezdőképernyő</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Állomásválasztó bezárása"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] text-[#3F4D40] transition-colors duration-150 hover:bg-[#F2F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 8 állomás áttekintő rács + opcionális Extra küldetés */}
        <div className="overflow-y-auto p-5 lg:p-6">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {STATIONS.map((station) => {
              const progress = stationsState[station.id];
              const isActive = currentView === station.id;
              const isCorrect = progress.checkStatus === 'correct';
              const needsFix = progress.checkStatus === 'needs_fix';

              let statusText = 'Szabadon megnyitható';
              let statusColor = 'text-[#5C6B5D]';
              let cardSurface =
                'border-[#DDE4D3] bg-[#FFFEFA] hover:border-[#C2592B]/60 hover:bg-[#FFFDF8]';

              if (isCorrect) {
                statusText = 'Helyes megoldás';
                statusColor = 'text-[#1E6B40]';
                cardSurface =
                  'border-[#A7D3B9] bg-[#F4FBF6] hover:border-[#1E6B40]';
              } else if (needsFix) {
                statusText = 'Javításra vár';
                statusColor = 'text-[#B53030]';
                cardSurface =
                  'border-[#E5B5B5] bg-[#FEF6F6] hover:border-[#B53030]';
              } else if (progress.visited) {
                statusText = 'Megnyitva';
                statusColor = 'text-[#48574A]';
              }

              if (isActive) {
                cardSurface =
                  'border-[#C2592B] bg-[#FFF8F4] ring-2 ring-[#C2592B]/25';
              }

              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => {
                    onSelectStation(station.id);
                    onClose();
                  }}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${cardSurface}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-[#C2592B] tabular-nums">
                      {station.id}. állomás
                    </span>
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E5EAD9] bg-[#F8F5EC]">
                      <StorybookImage
                        src={getStationThumbnail(station)}
                        alt={station.artworkAlt}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                        fallbackTitle={`${station.id}. állomás`}
                      />
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-base font-semibold leading-snug text-[#243025] lg:text-[17px]">
                    {station.title}
                  </h3>

                  <div
                    className={`mt-3 flex items-center gap-1.5 text-xs font-medium ${statusColor}`}
                  >
                    {isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    {needsFix && (
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{isActive ? 'Jelenlegi állomás' : statusText}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 border-t border-[#E1E7D8] pt-4">
            <button
              type="button"
              onClick={() => {
                onOpenExtraQuest();
                onClose();
              }}
              className={`flex w-full items-center justify-between gap-4 rounded-2xl border-2 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${
                currentView === 'extra'
                  ? 'border-[#C2592B] bg-[#FFF8F4] ring-2 ring-[#C2592B]/25'
                  : 'border-[#DFC67C] bg-[#FCF7E3] hover:border-[#C29B38] hover:bg-[#FAF1D0]'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E3CC7E] bg-[#FFFEFA]">
                  <StorybookImage
                    src={ARTWORK_ASSETS.quillPen}
                    alt="Írótoll tintatartóval"
                    className="h-full w-full object-cover"
                    fallbackTitle="Extra küldetés"
                  />
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#8B5908]">
                    <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Szabadon választható kreatív feladat</span>
                  </p>
                  <h3 className="font-display text-base font-bold text-[#243025] lg:text-lg">
                    {EXTRA_QUEST_TITLE}
                  </h3>
                </div>
              </div>

              <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#8B5908] whitespace-nowrap">
                <span>{currentView === 'extra' ? 'Jelenlegi feladat' : 'Megnyitás'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
