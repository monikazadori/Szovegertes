import {useEffect} from 'react';
import {BookOpen, X} from 'lucide-react';
import {STATION1_GLOSSARY} from '../data/station1Words';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlossaryModal({isOpen, onClose}: GlossaryModalProps) {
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
      aria-labelledby="glossary-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2920]/45 p-4 backdrop-blur-xs lg:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#D8E0CD] bg-[#FAF7EE] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E1E7D8] bg-[#FFFEFA] px-6 py-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-[#C2592B]" aria-hidden="true" />
            <h2
              id="glossary-modal-title"
              className="font-display text-2xl font-semibold text-[#243025]"
            >
              Szómagyarázat
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Szómagyarázat bezárása"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4DEC8] bg-[#FFFEFA] text-[#3F4D40] transition-colors duration-150 hover:bg-[#F2F5EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <dl className="divide-y divide-[#E4EAD9] overflow-y-auto px-6 py-4">
          {STATION1_GLOSSARY.map((entry) => (
            <div
              key={entry.word}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-3"
            >
              <dt className="min-w-[140px] font-display text-xl font-semibold text-[#9A4723]">
                {entry.word}:
              </dt>
              <dd className="text-lg leading-snug text-[#243025]">
                {entry.meaning}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex justify-end border-t border-[#E1E7D8] bg-[#FFFEFA] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] rounded-xl bg-[#C2592B] px-6 py-2.5 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#A84920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
          >
            Bezárás
          </button>
        </div>
      </div>
    </div>
  );
}
