import {
  Check,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import {STATIONS} from '../data/stations';
import {ActiveView, InvestigationState, StationId} from '../types/investigation';

interface TopBarProps {
  currentView: ActiveView;
  stationsState: InvestigationState['stations'];
  isFullscreen: boolean;
  onGoHome: () => void;
  onSelectStation: (id: StationId) => void;
  onOpenMenu: () => void;
  onToggleFullscreen: () => void;
  onRequestRestart: () => void;
}

export function TopBar({
  currentView,
  stationsState,
  isFullscreen,
  onGoHome,
  onSelectStation,
  onOpenMenu,
  onToggleFullscreen,
  onRequestRestart,
}: TopBarProps) {
  return (
    <header className="no-print shrink-0 border-b border-[#DDE4D3] bg-[#FFFEFA]/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-2.5 lg:gap-8 lg:px-8">
        {/* 1. zóna: Alkalmazás címe (Kezdőlap gomb) */}
        <button
          type="button"
          onClick={onGoHome}
          aria-current={currentView === 'home' ? 'page' : undefined}
          className="group flex min-h-[44px] shrink-0 items-center text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2592B]"
        >
          <span className="font-display text-lg font-semibold tracking-tight text-[#243025] whitespace-nowrap transition-colors group-hover:text-[#C2592B] lg:text-xl">
            A ravasz róka nyomában
          </span>
        </button>

        {/* 2. zóna: Állomásválasztó és gyors lépéssor */}
        <nav
          aria-label="Állomások közötti navigáció"
          className="flex items-center gap-3 shrink-0"
        >
          <div className="hidden items-center gap-1 rounded-xl border border-[#DDE4D3] bg-[#F4F6EE] p-1 lg:flex">
            {STATIONS.map((station) => {
              const progress = stationsState[station.id];
              const isActive = currentView === station.id;
              const isCorrect = progress.checkStatus === 'correct';
              const needsFix = progress.checkStatus === 'needs_fix';

              let btnStyle =
                'text-[#3F4D40] hover:bg-[#FFFEFA] hover:text-[#243025]';
              if (isActive) {
                btnStyle =
                  'bg-[#C2592B] text-white shadow-sm hover:bg-[#C2592B] hover:text-white';
              } else if (isCorrect) {
                btnStyle =
                  'bg-[#E4F3EA] text-[#1E6B40] hover:bg-[#D5ECDE]';
              } else if (needsFix) {
                btnStyle =
                  'bg-[#FCEAEA] text-[#B53030] hover:bg-[#F8D8D8]';
              } else if (progress.visited) {
                btnStyle =
                  'bg-[#FFFEFA] text-[#243025] border border-[#DCE3D2]';
              }

              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => onSelectStation(station.id)}
                  title={`${station.id}. ${station.title}`}
                  aria-label={`${station.id}. állomás: ${station.title}`}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${btnStyle}`}
                >
                  <span>{station.id}</span>
                  {!isActive && isCorrect && (
                    <Check
                      className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full bg-[#1E6B40] p-0.5 text-white"
                      aria-hidden="true"
                    />
                  )}
                  {!isActive && needsFix && (
                    <AlertCircle
                      className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full bg-[#B53030] p-0.5 text-white"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenMenu}
            className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#D4DEC8] bg-[#F4F6EE] px-4 py-2 text-sm font-semibold text-[#243025] whitespace-nowrap transition-colors duration-150 hover:bg-[#EAEFE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
          >
            <LayoutGrid className="h-4 w-4 text-[#C2592B]" aria-hidden="true" />
            <span>Állomásválasztó</span>
          </button>
        </nav>

        {/* 3. zóna: Teljes képernyő és újrakezdés */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-pressed={isFullscreen}
            title={
              isFullscreen
                ? 'Kilépés a teljes képernyőből'
                : 'Teljes képernyős megjelenítés'
            }
            className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] px-3.5 py-2 text-sm font-medium text-[#2F3B30] whitespace-nowrap transition-colors duration-150 hover:bg-[#F2F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4 text-[#4B5A4C]" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4 text-[#4B5A4C]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Normál nézet' : 'Teljes képernyő'}
            </span>
          </button>

          <button
            type="button"
            onClick={onRequestRestart}
            className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#E5CFC5] bg-[#FDF6F3] px-3.5 py-2 text-sm font-semibold text-[#9C3F1B] whitespace-nowrap transition-colors duration-150 hover:bg-[#F9EAE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">Teljes újrakezdés</span>
          </button>
        </div>
      </div>
    </header>
  );
}
