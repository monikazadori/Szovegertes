import {ArrowRight, LayoutGrid} from 'lucide-react';
import {ARTWORK_ASSETS} from '../data/stations';
import {StorybookImage} from './StorybookImage';

interface HomeViewProps {
  hasStarted: boolean;
  onStartInvestigation: () => void;
  onOpenMenu: () => void;
}

export function HomeView({
  hasStarted,
  onStartInvestigation,
  onOpenMenu,
}: HomeViewProps) {
  return (
    <section
      aria-labelledby="home-title"
      className="flex min-h-0 flex-1 overflow-y-auto px-5 py-4 lg:px-8 lg:py-6"
    >
      <div className="mx-auto my-auto grid w-full max-w-[1400px] grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Bal oldal: Nagy fa, ágán holló, alatta ravasz róka */}
        <div className="flex lg:col-span-7">
          <div className="w-full overflow-hidden rounded-3xl border border-[#DCE3D1] bg-[#FFFEFA] p-2.5 shadow-sm lg:p-3.5">
            <div className="aspect-4/3 h-full w-full overflow-hidden rounded-2xl bg-[#F2F5EC]">
              <StorybookImage
                src={ARTWORK_ASSETS.heroScene}
                alt="Nagy tölgyfa a réten, az ágán egy fekete holló ül, alatta pedig egy ravasz vörös róka áll és felfelé figyel."
                className="h-full w-full object-cover"
                fallbackTitle="A tölgyfa, a holló és a ravasz róka"
              />
            </div>
          </div>
        </div>

        {/* Jobb oldal: Cím, alcím, üdvözlő szöveg és fő gomb */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="text-base font-semibold tracking-wide text-[#9A4723] lg:text-lg">
            Két mese – egy történet – sok tanulság
          </p>

          <h1
            id="home-title"
            className="mt-2 font-display text-3xl font-bold leading-tight text-[#243025] sm:text-4xl lg:text-[42px]"
          >
            A ravasz róka nyomában
          </h1>

          <div className="mt-5 space-y-3.5 rounded-2xl border border-[#E2E8D8] bg-[#FFFEFA]/90 p-5 text-[#2F3B30] shadow-xs lg:p-6">
            <p className="font-display text-xl font-semibold text-[#243025]">
              Kedves Meseértő Nyomozók!
            </p>
            <p className="text-base leading-relaxed text-[#384639] lg:text-[17px]">
              Ma két különleges mesével ismerkedünk meg. Vajon hogyan jár túl a
              ravasz róka a holló eszén? Miben hasonlít a két történet, és miben
              különbözik? Derítsük ki együtt!
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onStartInvestigation}
              className="flex min-h-[52px] items-center gap-3 rounded-2xl bg-[#C2592B] px-7 py-3.5 text-lg font-semibold text-white shadow-sm whitespace-nowrap transition-colors duration-150 hover:bg-[#A84920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
            >
              <span>Induljon a nyomozás!</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {hasStarted && (
              <button
                type="button"
                onClick={onOpenMenu}
                className="flex min-h-[52px] items-center gap-2 rounded-2xl border border-[#D4DEC8] bg-[#FFFEFA] px-5 py-3.5 text-base font-semibold text-[#243025] whitespace-nowrap transition-colors duration-150 hover:bg-[#F2F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
              >
                <LayoutGrid className="h-5 w-5 text-[#C2592B]" aria-hidden="true" />
                <span>Állomások listája</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
