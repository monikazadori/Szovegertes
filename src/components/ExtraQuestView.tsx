import {useEffect, useState} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  FileText,
  Lightbulb,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import {
  EXTRA_QUEST_INSTRUCTION,
  EXTRA_QUEST_TITLE,
  EXTRA_SPINE_LETTERS,
} from '../data/extraPoem';
import {ARTWORK_ASSETS} from '../data/stations';
import {ExtraPoemRow} from '../types/investigation';
import {StorybookImage} from './StorybookImage';

interface ExtraQuestViewProps {
  rows: ExtraPoemRow[];
  onUpdateRow: (rowIndex: number, side: 'left' | 'right', value: string) => void;
  onClearPoem: () => void;
  onBackToStation8: () => void;
  onGoToCelebration: () => void;
}

export function ExtraQuestView({
  rows,
  onUpdateRow,
  onClearPoem,
  onBackToStation8,
  onGoToCelebration,
}: ExtraQuestViewProps) {
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [printMode, setPrintMode] = useState<'filled' | 'blank'>('filled');

  useEffect(() => {
    const handleAfterPrint = () => {
      setPrintMode('filled');
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  useEffect(() => {
    if (!isClearModalOpen && !isHelpModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsClearModalOpen(false);
        setIsHelpModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isClearModalOpen, isHelpModalOpen]);

  const triggerPrint = (mode: 'filled' | 'blank') => {
    setPrintMode(mode);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
      });
    });
  };

  const hasContent = rows.some(
    (r) => r.left.trim().length > 0 || r.right.trim().length > 0
  );

  return (
    <>
      {/* Képernyős interaktív nézet */}
      <section
        aria-labelledby="extra-quest-heading"
        className="no-print flex min-h-0 flex-1 flex-col overflow-hidden"
      >
        {/* Felső fejléc négy kisebb akvarell illusztrációval */}
        <div className="shrink-0 px-5 pt-2.5 pb-1.5 lg:px-8">
          <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] px-4 py-2.5 shadow-xs lg:px-5">
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 sm:flex">
                <div className="h-12 w-12 overflow-hidden rounded-xl border border-[#E5EAD9] bg-[#F6F4EA] lg:h-13 lg:w-13">
                  <StorybookImage
                    src={ARTWORK_ASSETS.ravenCheese}
                    alt="Fekete holló"
                    className="h-full w-full object-cover"
                    fallbackTitle="Holló"
                  />
                </div>
                <div className="h-12 w-12 overflow-hidden rounded-xl border border-[#E5EAD9] bg-[#F6F4EA] lg:h-13 lg:w-13">
                  <StorybookImage
                    src={ARTWORK_ASSETS.fox}
                    alt="Vörös róka"
                    className="h-full w-full object-cover"
                    fallbackTitle="Róka"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#9A4723] lg:text-sm">
                  Szabadon választható kreatív feladat{' '}
                  <span aria-hidden="true">·</span> Automatikus mentés
                </p>
                <h1
                  id="extra-quest-heading"
                  className="font-display text-xl font-bold text-[#243025] sm:text-2xl lg:text-[26px]"
                >
                  {EXTRA_QUEST_TITLE}
                </h1>
                <div className="mt-0.5 flex flex-wrap items-center gap-2.5">
                  <p className="text-sm font-semibold text-[#3C4B3D] lg:text-base">
                    {EXTRA_QUEST_INSTRUCTION}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsHelpModalOpen(true)}
                    className="flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#DFC67C] bg-[#FCF7E3] px-3 py-1 text-sm font-semibold text-[#8B5908] whitespace-nowrap transition-colors hover:border-[#C29B38] hover:bg-[#FAF1D0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
                  >
                    <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Segítség – Mutass példát!</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <div className="h-12 w-12 overflow-hidden rounded-xl border border-[#E5EAD9] bg-[#F6F4EA] lg:h-13 lg:w-13">
                <StorybookImage
                  src={ARTWORK_ASSETS.quillPen}
                  alt="Írótoll tintatartóval"
                  className="h-full w-full object-cover"
                  fallbackTitle="Írótoll"
                />
              </div>
              <div className="h-12 w-12 overflow-hidden rounded-xl border border-[#E5EAD9] bg-[#F6F4EA] lg:h-13 lg:w-13">
                <StorybookImage
                  src={ARTWORK_ASSETS.openBook}
                  alt="Nyitott mesekönyv"
                  className="h-full w-full object-cover"
                  fallbackTitle="Nyitott könyv"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Középső tízsoros, háromoszlopos versíró táblázat */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-1.5 lg:px-8">
          <div className="mx-auto w-full max-w-[1200px] rounded-3xl border border-[#DDE4D3] bg-[#FFFEFA] p-3 shadow-xs lg:p-4">
            <table
              aria-label="Fent-lent találkozó vers táblázata"
              className="w-full table-fixed border-separate border-spacing-y-1.5"
            >
              <colgroup>
                <col className="w-[calc(50%-28px)]" />
                <col className="w-14" />
                <col className="w-[calc(50%-28px)]" />
              </colgroup>
              <tbody>
                {EXTRA_SPINE_LETTERS.map((letter, rowIdx) => {
                  const row = rows[rowIdx] ?? {left: '', right: ''};
                  return (
                    <tr key={`${letter}-${rowIdx}`}>
                      <td className="pr-1.5">
                        <input
                          type="text"
                          value={row.left}
                          onChange={(e) =>
                            onUpdateRow(rowIdx, 'left', e.target.value)
                          }
                          aria-label={`${rowIdx + 1}. sor bal oldala (${letter} betű előtt)`}
                          placeholder="Sor eleje..."
                          className="h-10 w-full rounded-xl border border-[#D4DEC8] bg-[#FAF8F2] px-3.5 text-right text-base font-medium text-[#243025] placeholder:text-[#98A496] transition-colors focus:border-[#C2592B] focus:bg-[#FFFEFA] focus:outline-none lg:h-11 lg:text-lg"
                        />
                      </td>

                      <td className="text-center align-middle">
                        <div
                          aria-label={`${rowIdx + 1}. középső betű: ${letter}`}
                          className="mx-auto flex h-10 w-12 items-center justify-center rounded-xl border-2 border-[#E3CC7E] bg-[#FBF2D4] font-display text-xl font-bold text-[#A86E0A] select-none lg:h-11 lg:w-13 lg:text-2xl"
                        >
                          {letter}
                        </div>
                      </td>

                      <td className="pl-1.5">
                        <input
                          type="text"
                          value={row.right}
                          onChange={(e) =>
                            onUpdateRow(rowIdx, 'right', e.target.value)
                          }
                          aria-label={`${rowIdx + 1}. sor jobb oldala (${letter} betű után)`}
                          placeholder="...sor folytatása"
                          className="h-10 w-full rounded-xl border border-[#D4DEC8] bg-[#FAF8F2] px-3.5 text-left text-base font-medium text-[#243025] placeholder:text-[#98A496] transition-colors focus:border-[#C2592B] focus:bg-[#FFFEFA] focus:outline-none lg:h-11 lg:text-lg"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alsó vezérlősáv: visszatérés + nyomtatás + üres sablon + törlés */}
        <footer className="shrink-0 border-t border-[#DDE4D3] bg-[#F4F6EE]/95 px-5 py-2.5 lg:px-8 lg:py-3">
          <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBackToStation8}
                className="flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] px-4 py-2 text-sm font-semibold text-[#243025] whitespace-nowrap transition-colors hover:bg-[#F2F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:text-base"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Vissza a 8. állomáshoz</span>
              </button>

              <button
                type="button"
                onClick={onGoToCelebration}
                className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C2592B] px-4 py-2 text-sm font-semibold text-white shadow-xs whitespace-nowrap transition-colors hover:bg-[#A84920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:text-base"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Záróképernyő</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => triggerPrint('filled')}
                className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#246B43] px-4 py-2 text-sm font-semibold text-white shadow-xs whitespace-nowrap transition-colors hover:bg-[#1C5736] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#246B43] lg:text-base"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Nyomtatás</span>
              </button>

              <button
                type="button"
                onClick={() => triggerPrint('blank')}
                className="flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] px-4 py-2 text-sm font-semibold text-[#243025] whitespace-nowrap transition-colors hover:bg-[#EAEFE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B] lg:text-base"
              >
                <FileText className="h-4 w-4 text-[#9A4723]" aria-hidden="true" />
                <span>Üres sablon nyomtatása</span>
              </button>

              <button
                type="button"
                disabled={!hasContent}
                onClick={() => setIsClearModalOpen(true)}
                className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53030] lg:text-base ${
                  hasContent
                    ? 'border-[#E5B5B5] bg-[#FDF6F6] text-[#B53030] hover:bg-[#FCEAEA]'
                    : 'cursor-not-allowed border-[#E2E7DA] bg-[#EFF2E9] text-[#8E9B8F]'
                }`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Törlés</span>
              </button>
            </div>
          </div>
        </footer>
      </section>

      {/* Segítségablak példákkal (nyomtatásban nem jelenik meg) */}
      {isHelpModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="extra-help-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1F2920]/45 p-4 backdrop-blur-xs"
          onClick={() => setIsHelpModalOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-[#DDE4D3] bg-[#FAF7EE] p-6 shadow-xl lg:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E3CC7E] bg-[#FCF7E3] text-[#A86E0A]">
                  <Lightbulb className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2
                  id="extra-help-title"
                  className="font-display text-xl font-bold text-[#243025] lg:text-2xl"
                >
                  Hogyan készíts fent-lent találkozó verset?
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsHelpModalOpen(false)}
                aria-label="Segítség bezárása"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] text-[#3F4D40] transition-colors hover:bg-[#F2F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-base leading-relaxed text-[#2F3B30] lg:text-[17px]">
              Alkoss a meséhez kapcsolódó szavakat, kifejezéseket vagy rövid
              mondatokat úgy, hogy azokban szerepeljen a középen megadott betű!
              A középső betű a szó elején, belsejében vagy végén is állhat.
            </p>

            <div className="mt-4 rounded-2xl border border-[#DDE4D3] bg-[#FFFEFA] p-4 shadow-xs">
              <p className="mb-2.5 text-sm font-semibold text-[#9A4723]">
                Két mintasor:
              </p>

              <table
                aria-label="Mintasorok"
                className="w-full table-fixed border-separate border-spacing-y-2"
              >
                <colgroup>
                  <col className="w-[calc(50%-28px)]" />
                  <col className="w-14" />
                  <col className="w-[calc(50%-28px)]" />
                </colgroup>
                <tbody>
                  <tr>
                    <td className="pr-1.5">
                      <div className="flex h-10 items-center justify-end rounded-xl border border-[#D4DEC8] bg-[#FAF8F2] px-3.5 text-base font-medium text-[#243025] lg:text-lg">
                        A hiú
                      </div>
                    </td>
                    <td className="text-center align-middle">
                      <div className="mx-auto flex h-10 w-12 items-center justify-center rounded-xl border-2 border-[#E3CC7E] bg-[#FBF2D4] font-display text-xl font-bold text-[#A86E0A]">
                        H
                      </div>
                    </td>
                    <td className="pl-1.5">
                      <div className="flex h-10 items-center justify-start rounded-xl border border-[#D4DEC8] bg-[#FAF8F2] px-3.5 text-base font-medium text-[#243025] lg:text-lg">
                        olló
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td className="pr-1.5">
                      <div className="flex h-10 items-center justify-end rounded-xl border border-[#D4DEC8] bg-[#FAF8F2] px-3.5 text-base font-medium text-[#243025] lg:text-lg">
                        A róka h
                      </div>
                    </td>
                    <td className="text-center align-middle">
                      <div className="mx-auto flex h-10 w-12 items-center justify-center rounded-xl border-2 border-[#E3CC7E] bg-[#FBF2D4] font-display text-xl font-bold text-[#A86E0A]">
                        Í
                      </div>
                    </td>
                    <td className="pl-1.5">
                      <div className="flex h-10 items-center justify-start rounded-xl border border-[#D4DEC8] bg-[#FAF8F2] px-3.5 text-base font-medium text-[#243025] lg:text-lg">
                        zeleg.
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-center font-display text-lg font-semibold text-[#1E6B40]">
              Most rajtad a sor! Engedd szabadjára a képzeletedet!
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsHelpModalOpen(false)}
                className="min-h-[44px] rounded-xl bg-[#C2592B] px-6 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#A84920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
              >
                Értem, bezárom
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Törlés megerősítő ablak */}
      {isClearModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clear-poem-title"
          aria-describedby="clear-poem-desc"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1F2920]/45 p-4 backdrop-blur-xs"
          onClick={() => setIsClearModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#E1E7D8] bg-[#FFFEFA] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FCEAEA] text-[#B53030]">
                <AlertTriangle className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="clear-poem-title"
                  className="font-display text-xl font-semibold text-[#243025]"
                >
                  Verssorok törlése
                </h2>
                <p
                  id="clear-poem-desc"
                  className="mt-2 text-base leading-relaxed text-[#4B5A4C]"
                >
                  Biztosan törölni szeretnéd az összes beírt verssort? A művelet
                  nem vonható vissza.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsClearModalOpen(false)}
                className="min-h-[44px] rounded-xl border border-[#D4DEC8] bg-[#F4F6EE] px-5 py-2 text-sm font-semibold text-[#243025] whitespace-nowrap transition-colors hover:bg-[#EAEFE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
              >
                Mégsem
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearPoem();
                  setIsClearModalOpen(false);
                }}
                className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#B53030] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#992525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53030]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Igen, törlöm</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tiszta, A4-es, nyomtatóbarát nézet (kitöltött és üres sablon módhoz is) */}
      <div className="print-only mx-auto max-w-[175mm] bg-white text-[#1f2920]">
        <div className="border-b-2 border-[#c8bea0] pb-4 text-center">
          <p className="text-xs font-semibold tracking-wider text-[#7a5220] uppercase">
            A ravasz róka nyomában
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#1f2920]">
            {EXTRA_QUEST_TITLE}
          </h1>
          <p className="mt-1 text-base font-medium text-[#3b473c]">
            {EXTRA_QUEST_INSTRUCTION}
          </p>
          <p className="mt-4 text-left text-sm text-[#48574a]">
            Név: _______________________________________ &nbsp;&nbsp; Osztály:
            ____________
          </p>
        </div>

        <table className="mt-8 w-full table-fixed border-collapse">
          <colgroup>
            <col className="w-[44%]" />
            <col className="w-[12%]" />
            <col className="w-[44%]" />
          </colgroup>
          <tbody>
            {EXTRA_SPINE_LETTERS.map((letter, rowIdx) => {
              const row = rows[rowIdx] ?? {left: '', right: ''};
              const leftText = printMode === 'blank' ? '' : row.left;
              const rightText = printMode === 'blank' ? '' : row.right;
              return (
                <tr key={`print-${letter}-${rowIdx}`}>
                  <td className="h-14 border-b border-[#8e9a8d] pr-3 pb-1 text-right align-bottom text-lg font-medium">
                    {leftText}
                  </td>
                  <td className="h-14 px-2 py-1 text-center align-middle">
                    <div
                      style={{
                        WebkitPrintColorAdjust: 'exact',
                        printColorAdjust: 'exact',
                      }}
                      className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#c89b3c] bg-[#fcf5dc] font-display text-xl font-bold text-[#8c5a08]"
                    >
                      {letter}
                    </div>
                  </td>
                  <td className="h-14 border-b border-[#8e9a8d] pb-1 pl-3 text-left align-bottom text-lg font-medium">
                    {rightText}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
