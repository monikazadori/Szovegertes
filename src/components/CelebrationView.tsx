import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Feather,
  Home,
  LayoutGrid,
  RotateCcw,
} from 'lucide-react';
import {ARTWORK_ASSETS, STATION_IDS, STATIONS} from '../data/stations';
import {InvestigationState, StationId} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface CelebrationViewProps {
  stationsState: InvestigationState['stations'];
  onSelectStation: (id: StationId) => void;
  onOpenMenu: () => void;
  onGoHome: () => void;
  onRequestRestart: () => void;
  onOpenExtraQuest: () => void;
}

export function CelebrationView({
  stationsState,
  onSelectStation,
  onOpenMenu,
  onGoHome,
  onRequestRestart,
  onOpenExtraQuest,
}: CelebrationViewProps) {
  const completedCount = STATION_IDS.filter(
    (id) => stationsState[id].checkStatus === 'correct'
  ).length;
  const allCompleted = completedCount === STATION_IDS.length;

  return (
    <section
      aria-labelledby="celebration-heading"
      className="flex min-h-0 flex-1 overflow-y-auto px-5 py-4 lg:px-8 lg:py-5"
    >
      <div className="mx-auto my-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-9">
        {/* Bal oldal: Ünnepélyes akvarell illusztráció (róka, holló, fa, nyitott mesekönyv, arany nyomozói jelvény) */}
        <div className="flex lg:col-span-6">
          <div className="w-full overflow-hidden rounded-3xl border border-[#DCE3D1] bg-[#FFFEFA] p-2.5 shadow-sm lg:p-3.5">
            <div className="aspect-4/3 w-full overflow-hidden rounded-2xl bg-[#F2F5EC]">
              <StorybookImage
                src={ARTWORK_ASSETS.celebrationScene}
                alt="Nagy lombos fa alatt a róka és a holló, előttük egy nyitott mesekönyv és egy aranyszínű nyomozói jelvény"
                className="h-full w-full object-cover"
                fallbackTitle="A Meseértő Nyomozók ünnepi képe"
              />
            </div>
          </div>
        </div>

        {/* Jobb oldal: Gratuláció vagy hiányzó állomások + 8 állomás állapota + 3 gomb */}
        <div className="flex flex-col justify-center gap-4 lg:col-span-6">
          {allCompleted ? (
            <div className="flex flex-col gap-3.5 rounded-3xl border-2 border-[#D8CE9E] bg-[#FFFEFA] p-5 shadow-xs lg:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FBF2D4] text-[#B87D14]">
                  <Award className="h-7 w-7" aria-hidden="true" />
                </div>
                <div>
                  <h1
                    id="celebration-heading"
                    className="font-display text-2xl font-bold tracking-wide text-[#9A4723] sm:text-3xl"
                  >
                    GRATULÁLUNK, 3. B OSZTÁLY!
                  </h1>
                  <p className="text-base font-bold text-[#1E6B40] lg:text-lg">
                    Sikeresen teljesítettétek mind a nyolc állomást!
                  </p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[#2F3B30] lg:text-[17px]">
                Megismertétek Aiszóposz és La Fontaine meséjét, felismertétek a
                ravasz róka cselét, és megfejtettétek a történetek tanulságát.
              </p>

              <div className="rounded-2xl border border-[#E6D9A8] bg-[#FCF7E3] px-4 py-3 text-center">
                <p className="text-sm font-semibold text-[#5E4A18] lg:text-base">
                  Kiérdemeltétek a
                </p>
                <p className="mt-0.5 font-display text-2xl font-bold tracking-wider text-[#9A4723] lg:text-[26px]">
                  MESEÉRTŐ NYOMOZÓK
                </p>
                <p className="text-sm font-semibold text-[#5E4A18] lg:text-base">
                  kitüntető címet!
                </p>
              </div>

              {/* Nyolc zöld pipa az állomások sikeres teljesítésének jelzésére */}
              <div
                aria-label="Teljesített állomások"
                className="grid grid-cols-4 gap-2 sm:grid-cols-8"
              >
                {STATIONS.map((station) => (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => onSelectStation(station.id)}
                    title={`${station.id}. ${station.title}`}
                    aria-label={`${station.id}. állomás teljesítve: ${station.title}`}
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[#A7D3B9] bg-[#E8F6EE] px-2 py-2 text-[#1E6B40] transition-colors hover:bg-[#D9EFE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B40]"
                  >
                    <CheckCircle2
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-display text-sm font-bold tabular-nums">
                      {station.id}.
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5 rounded-3xl border-2 border-[#E2D6BE] bg-[#FFFEFA] p-5 shadow-xs lg:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF1E8] text-[#C2592B]">
                  <AlertCircle className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h1
                    id="celebration-heading"
                    className="font-display text-2xl font-bold text-[#243025] lg:text-[26px]"
                  >
                    Még van hátra feladat a nyomozásból!
                  </h1>
                  <p className="mt-1 text-base font-medium text-[#48574A] lg:text-[17px]">
                    Eddig{' '}
                    <strong className="font-bold text-[#9A4723] tabular-nums">
                      {completedCount}/8
                    </strong>{' '}
                    állomás teljesült. Térj vissza a hiányzó állomásokhoz, és
                    ellenőrizd a megoldásaidat!
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {STATIONS.map((station) => {
                  const done =
                    stationsState[station.id].checkStatus === 'correct';
                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => onSelectStation(station.id)}
                      title={`${station.id}. ${station.title}`}
                      className={`flex items-center justify-between gap-1.5 rounded-xl border-2 px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] ${
                        done
                          ? 'border-[#A7D3B9] bg-[#E8F6EE] text-[#1E6B40] hover:bg-[#DCF1E5]'
                          : 'border-[#E6C5B5] bg-[#FFF8F4] text-[#9A4723] hover:border-[#C2592B] hover:bg-[#FFEEE4]'
                      }`}
                    >
                      <span className="font-display text-sm font-bold tabular-nums">
                        {station.id}. állomás
                      </span>
                      {done ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          aria-label="Teljesítve"
                        />
                      ) : (
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          aria-label="Folytatás"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Három kötelező gomb */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenMenu}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] px-5 py-2.5 text-base font-semibold text-[#243025] whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-[#F2F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
            >
              <LayoutGrid
                className="h-5 w-5 text-[#C2592B]"
                aria-hidden="true"
              />
              <span>Állomásválasztó</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="flex min-h-[48px] items-center gap-2 rounded-xl bg-[#C2592B] px-5 py-2.5 text-base font-semibold text-white whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-[#A84920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
            >
              <Home className="h-5 w-5" aria-hidden="true" />
              <span>Kezdőképernyő</span>
            </button>

            <button
              type="button"
              onClick={onOpenExtraQuest}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[#D9B96A] bg-[#FCF6E1] px-5 py-2.5 text-base font-semibold text-[#8B5908] whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-[#F8ECC5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
            >
              <Feather className="h-5 w-5" aria-hidden="true" />
              <span>Extra küldetés</span>
            </button>

            <button
              type="button"
              onClick={onRequestRestart}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-[#E5CFC5] bg-[#FDF6F3] px-5 py-2.5 text-base font-semibold text-[#9C3F1B] whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-[#F9EAE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              <span>Teljes újrakezdés</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
