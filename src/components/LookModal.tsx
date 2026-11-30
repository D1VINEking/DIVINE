import { Check, X } from 'lucide-react';
import { useEffect } from 'react';
import { NailLook } from '../data/promoData';
import { StudioImage } from './StudioImage';

interface LookModalProps {
  look: NailLook | null;
  isSelected: boolean;
  onClose: () => void;
  onSelectForClaim: (look: NailLook) => void;
}

export function LookModal({ look, isSelected, onClose, onSelectForClaim }: LookModalProps) {
  useEffect(() => {
    if (!look) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [look, onClose]);

  if (!look) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="look-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#170E13]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-[#EADCE2] dark:border-[#3D2331] bg-white dark:bg-[#22141C] overflow-hidden grid grid-cols-1 sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[3/4] bg-[#F4E9EE] dark:bg-[#2A1722]">
          <StudioImage src={look.src} alt={look.alt} title={look.title} />
        </div>

        <div className="p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C46] dark:text-[#F49AC0]">
                  {look.shapeLabel}
                </p>
                <h3
                  id="look-modal-title"
                  className="font-display text-2xl font-semibold text-[#25131C] dark:text-[#FAF0F4] mt-1"
                >
                  {look.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="min-h-[44px] min-w-[44px] rounded-lg border border-[#EADCE2] dark:border-[#3D2331] inline-flex items-center justify-center text-[#4E2F3E] dark:text-[#E9CBD9] hover:border-[#7A1C46] dark:hover:border-[#F49AC0] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm font-medium text-[#25131C] dark:text-[#FAF0F4] mt-4">
              {look.subtitle}
            </p>
            <p className="text-sm leading-relaxed text-[#6B4B59] dark:text-[#D5B7C5] mt-2">
              {look.finishNote}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectForClaim(look);
              onClose();
            }}
            className="w-full min-h-[48px] px-5 rounded-lg bg-[#7A1C46] hover:bg-[#611437] dark:bg-[#F49AC0] dark:hover:bg-[#F7B2CE] text-white dark:text-[#170E13] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {isSelected && <Check className="w-4 h-4" aria-hidden="true" />}
            <span>{isSelected ? 'Selected — Go to claim form' : 'Claim 15% off with this look'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
