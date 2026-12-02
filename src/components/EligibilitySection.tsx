import { STUDIO_CONFIG } from '../data/promoData';

const LOYALTY_STEPS = [
  {
    number: '01',
    title: '3+ Visits · 15% Off',
    detail:
      'Clients who have visited Layo Nails more than twice in 2026 unlock 15% off their next studio nail set from Dec 15 to Dec 27.',
  },
  {
    number: '02',
    title: '7+ Visits · Home Service',
    detail:
      'Have 7+ visits in 2026? Alongside your 15% December discount, you unlock convenient home service nail appointments.',
  },
  {
    number: '03',
    title: 'Redeem on WhatsApp',
    detail:
      'Verify your visit count below, select studio or home service, and send your pre-filled loyalty note directly on WhatsApp.',
  },
];

interface EligibilitySectionProps {
  onJumpToClaim: () => void;
}

export function EligibilitySection({ onJumpToClaim }: EligibilitySectionProps) {
  return (
    <section
      id="eligibility"
      className="py-16 sm:py-20 border-b border-[#EADCE2] dark:border-[#361F2C] bg-[#F6EFF2]/70 dark:bg-[#1D1218]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="rounded-xl border border-[#DFC7D2] dark:border-[#412534] bg-white dark:bg-[#22141C] p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#EADCE2] dark:border-[#361F2C]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A1C46] dark:text-[#F49AC0]">
                December Client Appreciation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#25131C] dark:text-[#FAF0F4] mt-2 [text-wrap:balance]">
                {STUDIO_CONFIG.offerHeadline}
              </h2>
              <p className="text-base text-[#6B4B59] dark:text-[#D5B7C5] mt-2.5 leading-relaxed">
                {STUDIO_CONFIG.offerDetail}
              </p>
            </div>

            <button
              type="button"
              onClick={onJumpToClaim}
              className="min-h-[48px] px-6 rounded-lg bg-[#7A1C46] hover:bg-[#611437] dark:bg-[#F49AC0] dark:hover:bg-[#F7B2CE] text-white dark:text-[#170E13] text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Confirm visits &amp; claim
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            {LOYALTY_STEPS.map((step) => (
              <div key={step.number} className="space-y-2.5">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#7A1C46] dark:text-[#F49AC0] block">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#25131C] dark:text-[#FAF0F4]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#6B4B59] dark:text-[#D5B7C5]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
