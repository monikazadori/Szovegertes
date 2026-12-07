import {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {CelebrationView} from './components/CelebrationView';
import {ExtraQuestView} from './components/ExtraQuestView';
import {HomeView} from './components/HomeView';
import {RestartConfirmModal} from './components/RestartConfirmModal';
import {StationMenuModal} from './components/StationMenuModal';
import {StationView} from './components/StationView';
import {TopBar} from './components/TopBar';
import {getStationById, STATION_IDS} from './data/stations';
import {useInvestigationState} from './hooks/useInvestigationState';

export default function App() {
  const {
    state,
    goToHome,
    goToStation,
    goToCelebration,
    goToExtraQuest,
    goBack,
    goNext,
    placeStation1Word,
    selectStation2Phrase,
    selectStation3Choice,
    selectStation4Phrase,
    placeStation5Event,
    placeStation6Card,
    placeStation7Trait,
    selectStation8Choice,
    updateExtraPoemRow,
    clearExtraPoem,
    checkStation,
    retryStation,
    resetAll,
  } = useInvestigationState();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRestartModalOpen, setIsRestartModalOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted by iframe permissions; fail silently
    }
  }, []);

  const hasStarted = STATION_IDS.some(
    (id) =>
      state.stations[id].visited ||
      state.stations[id].checkStatus !== 'idle' ||
      Object.keys(state.stations[id].answers).length > 0
  );

  const activeStation =
    state.currentView === 'home' ||
    state.currentView === 'celebration' ||
    state.currentView === 'extra'
      ? null
      : getStationById(state.currentView);

  return (
    <div className="print-reset-shell flex h-dvh flex-col overflow-hidden bg-gradient-to-b from-[#FAF7EE] via-[#F5F7EF] to-[#EEF3E6] text-[#243025]">
      <TopBar
        currentView={state.currentView}
        stationsState={state.stations}
        isFullscreen={isFullscreen}
        onGoHome={goToHome}
        onSelectStation={goToStation}
        onOpenMenu={() => setIsMenuOpen(true)}
        onToggleFullscreen={handleToggleFullscreen}
        onRequestRestart={() => setIsRestartModalOpen(true)}
      />

      <main className="print-reset-shell flex min-h-0 flex-1 flex-col overflow-hidden">
        <AnimatePresence mode="wait">
          {state.currentView === 'home' ? (
            <motion.div
              key="home"
              initial={{opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="flex min-h-0 flex-1 flex-col"
            >
              <HomeView
                hasStarted={hasStarted}
                onStartInvestigation={() => goToStation(1)}
                onOpenMenu={() => setIsMenuOpen(true)}
              />
            </motion.div>
          ) : state.currentView === 'celebration' ? (
            <motion.div
              key="celebration"
              initial={{opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="flex min-h-0 flex-1 flex-col"
            >
              <CelebrationView
                stationsState={state.stations}
                onSelectStation={goToStation}
                onOpenMenu={() => setIsMenuOpen(true)}
                onGoHome={goToHome}
                onRequestRestart={() => setIsRestartModalOpen(true)}
                onOpenExtraQuest={goToExtraQuest}
              />
            </motion.div>
          ) : state.currentView === 'extra' ? (
            <motion.div
              key="extra"
              initial={{opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="print-reset-shell flex min-h-0 flex-1 flex-col"
            >
              <ExtraQuestView
                rows={state.extraPoem}
                onUpdateRow={updateExtraPoemRow}
                onClearPoem={clearExtraPoem}
                onBackToStation8={() => goToStation(8)}
                onGoToCelebration={goToCelebration}
              />
            </motion.div>
          ) : (
            activeStation && (
              <motion.div
                key={`station-${activeStation.id}`}
                initial={{opacity: 0, y: 6}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
                className="flex min-h-0 flex-1 flex-col"
              >
                <StationView
                  station={activeStation}
                  progress={state.stations[activeStation.id]}
                  onBack={goBack}
                  onNext={goNext}
                  onCheck={checkStation}
                  onRetry={retryStation}
                  onOpenMenu={() => setIsMenuOpen(true)}
                  onPlaceStation1Word={placeStation1Word}
                  onSelectStation2Phrase={selectStation2Phrase}
                  onSelectStation3Choice={selectStation3Choice}
                  onSelectStation4Phrase={selectStation4Phrase}
                  onPlaceStation5Event={placeStation5Event}
                  onPlaceStation6Card={placeStation6Card}
                  onPlaceStation7Trait={placeStation7Trait}
                  onSelectStation8Choice={selectStation8Choice}
                  onOpenExtraQuest={goToExtraQuest}
                />
              </motion.div>
            )
          )}
        </AnimatePresence>
      </main>

      <StationMenuModal
        isOpen={isMenuOpen}
        currentView={state.currentView}
        stationsState={state.stations}
        onClose={() => setIsMenuOpen(false)}
        onGoHome={goToHome}
        onSelectStation={goToStation}
        onOpenExtraQuest={goToExtraQuest}
      />

      <RestartConfirmModal
        isOpen={isRestartModalOpen}
        onCancel={() => setIsRestartModalOpen(false)}
        onConfirm={() => {
          resetAll();
          setIsRestartModalOpen(false);
        }}
      />
    </div>
  );
}
