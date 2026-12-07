import {useEffect} from 'react';
import {AlertTriangle, RotateCcw} from 'lucide-react';

interface RestartConfirmModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function RestartConfirmModal({
  isOpen,
  onCancel,
  onConfirm,
}: RestartConfirmModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="restart-modal-title"
      aria-describedby="restart-modal-desc"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2920]/45 p-4 backdrop-blur-xs"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-[#E1E7D8] bg-[#FFFEFA] p-6 shadow-xl lg:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FCEAEA] text-[#B53030]">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="restart-modal-title"
              className="font-display text-xl font-semibold text-[#243025]"
            >
              Teljes újrakezdés
            </h2>
            <p
              id="restart-modal-desc"
              className="mt-2 text-base leading-relaxed text-[#4B5A4C]"
            >
              Biztosan elölről szeretnéd kezdeni a nyomozást? Minden eddigi
              válaszod és az állomásokon elért haladásod törlődni fog.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[46px] rounded-xl border border-[#D4DEC8] bg-[#F4F6EE] px-5 py-2.5 text-sm font-semibold text-[#243025] whitespace-nowrap transition-colors duration-150 hover:bg-[#EAEFE1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2592B]"
          >
            Mégsem
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex min-h-[46px] items-center gap-2 rounded-xl bg-[#B53030] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#992525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53030]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Igen, újrakezdem</span>
          </button>
        </div>
      </div>
    </div>
  );
}
