import { Check, Eye } from 'lucide-react';
import { NAIL_LOOKS, NailLook } from '../data/promoData';
import { StudioImage } from './StudioImage';

interface LookbookSectionProps {
  selectedLookId: string;
  onSelectLookForClaim: (look: NailLook) => void;
  onInspectLook: (look: NailLook) => void;
}

export function LookbookSection({
  selectedLookId,
  onSelectLookForClaim,
  onInspectLook,
}: LookbookSectionProps) {
  return (
    <section
      id="lookbook"
      className="py-16 sm:py-20 border-b border-[#EADCE2] dark:border-[#361F2C]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A1C46] dark:text-[#F49AC0] mb-2">
              Studio Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#25131C] dark:text-[#FAF0F4] [text-wrap:balance]">
              Recent sets from the chair
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#6B4B59] dark:text-[#CBA9B9] max-w-md">
            Tap any look to inspect the detail up close, or attach a favourite directly to your December loyalty claim.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {NAIL_LOOKS.map((look) => {
            const isSelected = selectedLookId === look.id;

            return (
              <article
                key={look.id}
                className={`group flex flex-col rounded-xl border bg-white dark:bg-[#22141C] overflow-hidden transition-colors ${
                  isSelected
                    ? 'border-[#7A1C46] dark:border-[#F49AC0]'
                    : 'border-[#EADCE2] dark:border-[#361F2C]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onInspectLook(look)}
                  aria-label={`Inspect ${look.title} details`}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4E9EE] dark:bg-[#2A1722] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7A1C46]"
                >
                  <StudioImage
                    src={look.src}
                    alt={look.alt}
                    title={look.title}
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#6B4B59] dark:text-[#CBA9B9]">
                      {look.shapeLabel}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#25131C] dark:text-[#FAF0F4] mt-1">
                      {look.title}
                    </h3>
                    <p className="text-sm text-[#6B4B59] dark:text-[#D5B7C5] mt-1.5 leading-relaxed">
                      {look.finishNote}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EADCE2] dark:border-[#361F2C] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectLookForClaim(look)}
                      className={`flex-1 min-h-[44px] px-3 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#7A1C46] dark:bg-[#F49AC0] text-white dark:text-[#170E13]'
                          : 'bg-[#F6EDF1] dark:bg-[#2E1B26] text-[#7A1C46] dark:text-[#F49AC0] hover:bg-[#EDDDE5] dark:hover:bg-[#3B2331]'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4" aria-hidden="true" />}
                      <span>{isSelected ? 'Selected for claim' : 'Use for claim'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectLook(look)}
                      aria-label={`View ${look.title}`}
                      className="min-h-[44px] min-w-[44px] rounded-lg border border-[#EADCE2] dark:border-[#3D2331] inline-flex items-center justify-center text-[#4E2F3E] dark:text-[#E9CBD9] hover:border-[#7A1C46] dark:hover:border-[#F49AC0] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
