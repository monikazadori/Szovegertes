import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Feather,
  RotateCcw,
} from 'lucide-react';
import {ARTWORK_ASSETS, STATIONS} from '../data/stations';
import {Station1Category} from '../data/station1Words';
import {Station2Color} from '../data/station2Aesop';
import {Station4Color} from '../data/station4LaFontaine';
import {Station6Category} from '../data/station6Comparison';
import {Station7Category} from '../data/station7Traits';
import {StationId, StationMeta, StationProgress} from '../types/investigation';
import {Station1WordHunt} from './Station1WordHunt';
import {Station2Aesop} from './Station2Aesop';
import {Station3ProseFable} from './Station3ProseFable';
import {Station4LaFontaine} from './Station4LaFontaine';
import {Station5VerseFable} from './Station5VerseFable';
import {Station6Comparison} from './Station6Comparison';
import {Station7Traits} from './Station7Traits';
import {Station8Moral} from './Station8Moral';
import {StorybookImage} from './StorybookImage';

interface StationViewProps {
  station: StationMeta;
  progress: StationProgress;
  onBack: () => void;
  onNext: () => void;
  onCheck: (id: StationId) => void;
  onRetry: (id: StationId) => void;
  onOpenMenu: () => void;
  onPlaceStation1Word: (word: string, target: Station1Category | null) => void;
  onSelectStation2Phrase: (color: Station2Color, phraseIndex: number) => void;
  onSelectStation3Choice: (statementId: number, value: boolean) => void;
  onSelectStation4Phrase: (color: Station4Color, phraseIndex: number) => void;
  onPlaceStation5Event: (eventId: number, targetSlotIndex: number | null) => void;
  onPlaceStation6Card: (cardId: string, target: Station6Category | null) => void;
  onPlaceStation7Trait: (traitId: string, target: Station7Category | null) => void;
  onSelectStation8Choice: (questionId: number, optionId: 'a' | 'b' | 'c') => void;
  onOpenExtraQuest: () => void;
}

function StationCharacterPanel({station}: {station: StationMeta}) {
  if (station.artwork === 'compare_ravens') {
    return (
      <div className="flex h-full flex-col justify-center gap-4 rounded-3xl border border-[#DDE4D3] bg-[#FFFEFA] p-4 shadow-xs">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4">
          <figure className="flex flex-col items-center gap-2 rounded-2xl bg-[#F6F4EA] p-3">
            <div className="aspect-square w-full max-w-[165px] overflow-hidden rounded-xl bg-[#FFFEFA]">
              <StorybookImage
                src={ARTWORK_ASSETS.ravenMeat}
                alt="Fekete holló csőrében egy darab hússal"
                className="h-full w-full object-cover"
                fallbackTitle="Holló hússal"
              />
            </div>
            <figcaption className="text-sm font-semibold text-[#3D4B3E]">
              Első mese: hús
            </figcaption>
          </figure>

          <figure className="flex flex-col items-center gap-2 rounded-2xl bg-[#F6F4EA] p-3">
            <div className="aspect-square w-full max-w-[165px] overflow-hidden rounded-xl bg-[#FFFEFA]">
              <StorybookImage
                src={ARTWORK_ASSETS.ravenCheese}
                alt="Fekete holló csőrében egy darab sajttal"
                className="h-full w-full object-cover"
                fallbackTitle="Holló sajttal"
              />
            </div>
            <figcaption className="text-sm font-semibold text-[#3D4B3E]">
              Második mese: sajt
            </figcaption>
          </figure>
        </div>
      </div>
    );
  }

  let src: string = ARTWORK_ASSETS.fox;
  let caption = 'A ravasz vörös róka';

  if (station.artwork === 'raven_meat') {
    src = ARTWORK_ASSETS.ravenMeat;
    caption = 'A holló csőrében a hús';
  } else if (station.artwork === 'raven_cheese') {
    src = ARTWORK_ASSETS.ravenCheese;
    caption = 'A holló csőrében a sajt';
  } else if (station.artwork === 'hero_scene') {
    src = ARTWORK_ASSETS.heroScene;
    caption = 'A holló és a róka a tölgyfánál';
  }

  return (
    <figure className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl border border-[#DDE4D3] bg-[#FFFEFA] p-5 shadow-xs">
      <div
        className={`w-full overflow-hidden rounded-2xl bg-[#F6F4EA] ${
          station.artwork === 'hero_scene' ? 'aspect-4/3' : 'aspect-square max-w-[300px]'
        }`}
      >
        <StorybookImage
          src={src}
          alt={station.artworkAlt}
          className="h-full w-full object-cover"
          fallbackTitle={caption}
        />
      </div>
      <figcaption className="text-center text-base font-medium text-[#445445]">
        {caption}
      </figcaption>
    </figure>
  );
}

export function StationView({
  station,
  progress,
  onBack,
  onNext,
  onCheck,
  onRetry,
  onOpenMenu,
  onPlaceStation1Word,
  onSelectStation2Phrase,
  onSelectStation3Choice,
  onSelectStation4Phrase,
  onPlaceStation5Event,
  onPlaceStation6Card,
  onPlaceStation7Trait,
  onSelectStation8Choice,
  onOpenExtraQuest,
}: StationViewProps) {
  const isLastStation = station.id === STATIONS.length;

  return (
    <section
      aria-labelledby="station-heading"
      className="flex min-h-0 flex-1 flex-col overflow-hidden"
    >
      {/* 1. Állomás fejléc (különálló felső sáv) */}
      <div className="shrink-0 px-5 pt-3 pb-2 lg:px-8 lg:pt-3.5">
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#9A4723] tabular-nums lg:text-base">
              {station.id}. állomás <span aria-hidden="true">·</span> {station.id}{' '}
              / {STATIONS.length}
            </p>
            <h1
              id="station-heading"
              className="mt-0.5 font-display text-2xl font-bold text-[#243025] sm:text-3xl lg:text-[32px]"
            >
              {station.title}
            </h1>
          </div>

          {/* Állapotjelző (színen kívül ikon + szöveg) */}
          {progress.checkStatus === 'correct' && (
            <div className="flex items-center gap-2 rounded-xl border border-[#A7D3B9] bg-[#E8F6EE] px-4 py-2 text-sm font-semibold text-[#1E6B40] lg:text-base">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Helyes megoldás</span>
            </div>
          )}

          {progress.checkStatus === 'needs_fix' && (
            <div className="flex items-center gap-2 rounded-xl border border-[#E5B5B5] bg-[#FCEAEA] px-4 py-2 text-sm font-semibold text-[#B53030] lg:text-base">
              <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Javítandó válaszok</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Fő munkaterület (önállóan görgethető középső terület) */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-2 lg:px-8">
        <div className="mx-auto flex min-h-full w-full max-w-[1400px] flex-col">
          {station.id === 1 ? (
            <Station1WordHunt
              progress={progress}
              onPlaceWord={onPlaceStation1Word}
            />
          ) : station.id === 2 ? (
            <Station2Aesop
              progress={progress}
              onSelectPhrase={onSelectStation2Phrase}
            />
          ) : station.id === 3 ? (
            <Station3ProseFable
              progress={progress}
              onSelectChoice={onSelectStation3Choice}
            />
          ) : station.id === 4 ? (
            <Station4LaFontaine
              progress={progress}
              onSelectPhrase={onSelectStation4Phrase}
            />
          ) : station.id === 5 ? (
            <Station5VerseFable
              progress={progress}
              onPlaceEvent={onPlaceStation5Event}
            />
          ) : station.id === 6 ? (
            <Station6Comparison
              progress={progress}
              onPlaceCard={onPlaceStation6Card}
            />
          ) : station.id === 7 ? (
            <Station7Traits
              progress={progress}
              onPlaceTrait={onPlaceStation7Trait}
            />
          ) : station.id === 8 ? (
            <Station8Moral
              progress={progress}
              onSelectChoice={onSelectStation8Choice}
            />
          ) : (
            <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-4">
                <StationCharacterPanel station={station} />
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-[#DDE4D3] bg-[#FFFEFA] p-6 shadow-xs lg:col-span-8 lg:p-8">
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3EFE2] text-[#C2592B]">
                    <BookOpen className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-semibold text-[#243025]">
                    {station.id}. állomás munkaterülete
                  </h2>

                  <p className="mt-2.5 max-w-xl text-base leading-relaxed text-[#48574A] lg:text-lg">
                    Ez az állomás készen áll a feladat befogadására. A navigáció,
                    az ellenőrzés és az előrehaladás mentése már aktív, a pontos
                    feladatok a következő lépésekben kerülnek ide.
                  </p>

                  {progress.feedbackMessage && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`mt-5 flex max-w-xl items-center gap-2.5 rounded-2xl border px-4 py-3 text-left text-sm font-medium lg:text-base ${
                        progress.checkStatus === 'correct'
                          ? 'border-[#A7D3B9] bg-[#E8F6EE] text-[#1E6B40]'
                          : progress.checkStatus === 'needs_fix'
                          ? 'border-[#E5B5B5] bg-[#FCEAEA] text-[#B53030]'
                          : 'border-[#E2D9C5] bg-[#FAF6EC] text-[#5B4926]'
                      }`}
                    >
                      {progress.checkStatus === 'correct' ? (
                        <CheckCircle2
                          className="h-5 w-5 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="h-5 w-5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{progress.feedbackMessage}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-center border-t border-[#ECEFE5] pt-4">
                  <button
                    type="button"
                    onClick={onOpenMenu}
                    className="text-sm font-semibold text-[#9A4723] underline decoration-[#C2592B]/40 underline-offset-4 transition-colors hover:text-[#783314] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
                  >
                    Ugrás másik állomásra az állomásválasztóval
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. Alsó navigációs sáv (különálló, átfedésmentes terület) */}
      <footer className="shrink-0 border-t border-[#DDE4D3] bg-[#F4F6EE]/95 px-5 py-2.5 lg:px-8 lg:py-3">
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex min-h-[46px] items-center gap-2 rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] px-5 py-2 text-base font-semibold text-[#243025] whitespace-nowrap transition-colors duration-150 hover:bg-[#F2F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span>Vissza</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onCheck(station.id)}
              className="flex min-h-[46px] items-center gap-2 rounded-xl bg-[#246B43] px-6 py-2 text-base font-semibold text-white shadow-xs whitespace-nowrap transition-colors duration-150 hover:bg-[#1C5736] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#246B43]"
            >
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <span>Ellenőrzés</span>
            </button>

            <button
              type="button"
              onClick={() => onRetry(station.id)}
              className="flex min-h-[46px] items-center gap-2 rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] px-5 py-2 text-base font-semibold text-[#243025] whitespace-nowrap transition-colors duration-150 hover:bg-[#EAEFE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              <span>Újrapróbálom</span>
            </button>
          </div>

          {isLastStation ? (
            <div className="flex flex-wrap items-center gap-2.5">
              {progress.checkStatus === 'correct' && (
                <button
                  type="button"
                  onClick={onOpenExtraQuest}
                  className="flex min-h-[46px] items-center gap-2 rounded-xl border-2 border-[#D9B96A] bg-[#FCF6E1] px-5 py-2 text-base font-semibold text-[#8B5908] shadow-xs whitespace-nowrap transition-colors duration-150 hover:bg-[#F8ECC5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
                >
                  <Feather className="h-5 w-5" aria-hidden="true" />
                  <span>Extra küldetés</span>
                </button>
              )}

              <button
                type="button"
                onClick={onNext}
                className="flex min-h-[46px] items-center gap-2 rounded-xl bg-[#C2592B] px-6 py-2 text-base font-semibold text-white shadow-xs whitespace-nowrap transition-colors duration-150 hover:bg-[#A84920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
              >
                <span>Nyomozás lezárása</span>
                <Award className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className="flex min-h-[46px] items-center gap-2 rounded-xl bg-[#C2592B] px-6 py-2 text-base font-semibold text-white shadow-xs whitespace-nowrap transition-colors duration-150 hover:bg-[#A84920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
            >
              <span>Tovább</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>
    </section>
  );
}
