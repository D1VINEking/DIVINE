import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { NAIL_LOOKS, NailLook, STUDIO_CONFIG } from '../data/promoData';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onClaimOffer: (look?: NailLook) => void;
  onExploreLookbook: () => void;
}

const SIGNATURE_SHAPES = NAIL_LOOKS.slice(0, 3);

export function HeroSection({ onClaimOffer, onExploreLookbook }: HeroSectionProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featured = SIGNATURE_SHAPES[featuredIndex];

  return (
    <section
      id="home"
      className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#EADCE2] dark:border-[#361F2C]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A1C46] dark:text-[#F49AC0] mb-4">
              {STUDIO_CONFIG.business} · December Loyalty Promo
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#25131C] dark:text-[#FAF0F4] [text-wrap:balance] max-w-xl">
              Thank you for being a loyal client
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#6B4B59] dark:text-[#D5B7C5] max-w-xl">
              Pretty nails, prettier perks. Explore our signature Stiletto, Almond, and Square sets—plus{' '}
              <span className="font-semibold text-[#25131C] dark:text-[#FAF0F4]">
                {STUDIO_CONFIG.offer} your next appointment
              </span>{' '}
              for 3+ visits in 2026, and{' '}
              <span className="font-semibold text-[#25131C] dark:text-[#FAF0F4]">
                home service unlocked at 7+ visits
              </span>
              .
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onClaimOffer(featured)}
                className="min-h-[48px] px-6 rounded-lg bg-[#7A1C46] hover:bg-[#611437] dark:bg-[#F49AC0] dark:hover:bg-[#F7B2CE] text-white dark:text-[#170E13] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Claim my 15% offer</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreLookbook}
                className="min-h-[48px] px-6 rounded-lg border border-[#D9C2CC] dark:border-[#4A2B3B] bg-white dark:bg-[#22141C] hover:border-[#7A1C46] dark:hover:border-[#F49AC0] text-[#25131C] dark:text-[#FAF0F4] text-sm sm:text-base font-medium inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                Explore all {NAIL_LOOKS.length} nail looks
              </button>
            </div>
          </div>

          <dl className="mt-10 pt-8 border-t border-[#EADCE2] dark:border-[#361F2C] grid grid-cols-3 gap-4 sm:gap-8">
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-[#6B4B59] dark:text-[#CBA9B9]">
                3+ Visits
              </dt>
              <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#7A1C46] dark:text-[#F49AC0]">
                15% Off
              </dd>
            </div>
            <div className="border-l border-[#EADCE2] dark:border-[#361F2C] pl-4 sm:pl-8">
              <dt className="text-xs uppercase tracking-[0.12em] text-[#6B4B59] dark:text-[#CBA9B9]">
                Home Service
              </dt>
              <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#25131C] dark:text-[#FAF0F4]">
                7+ Visits
              </dd>
            </div>
            <div className="border-l border-[#EADCE2] dark:border-[#361F2C] pl-4 sm:pl-8">
              <dt className="text-xs uppercase tracking-[0.12em] text-[#6B4B59] dark:text-[#CBA9B9]">
                Promo Dates
              </dt>
              <dd className="mt-1 font-mono text-2xl sm:text-3xl font-medium tabular-nums text-[#25131C] dark:text-[#FAF0F4]">
                Dec 15–27
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#EADCE2] dark:border-[#361F2C] bg-white dark:bg-[#22141C] p-4 sm:p-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#F4E9EE] dark:bg-[#2A1722]">
            <StudioImage src={featured.src} alt={featured.alt} title={featured.title} />
          </div>

          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#7A1C46] dark:text-[#F49AC0] font-semibold">
                {featured.shapeLabel}
              </p>
              <h2 className="font-display text-xl font-semibold text-[#25131C] dark:text-[#FAF0F4] mt-0.5">
                {featured.title}
              </h2>
              <p className="text-sm text-[#6B4B59] dark:text-[#CBA9B9] mt-0.5">
                {featured.subtitle}
              </p>
            </div>

            <span className="font-mono text-xs tabular-nums text-[#6B4B59] dark:text-[#CBA9B9] pt-1 shrink-0">
              0{featuredIndex + 1} / 0{SIGNATURE_SHAPES.length}
            </span>
          </div>

          <div className="mt-4 pt-3 border-t border-[#EADCE2] dark:border-[#361F2C] grid grid-cols-3 gap-2.5">
            {SIGNATURE_SHAPES.map((look, index) => {
              const isSelected = index === featuredIndex;
              const shapeHeading =
                look.shape === 'stiletto' ? 'Stiletto' : look.shape === 'almond' ? 'Almond' : 'Square';

              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setFeaturedIndex(index)}
                  aria-label={`Preview ${shapeHeading}: ${look.title}`}
                  aria-pressed={isSelected}
                  className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7A1C46]"
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden rounded-md border-2 transition-all ${
                      isSelected
                        ? 'border-[#7A1C46] dark:border-[#F49AC0]'
                        : 'border-transparent opacity-75 group-hover:opacity-100'
                    }`}
                  >
                    <StudioImage src={look.src} alt={look.alt} title={look.title} />
                  </div>
                  <span
                    className={`mt-1.5 block text-xs font-medium capitalize ${
                      isSelected
                        ? 'text-[#7A1C46] dark:text-[#F49AC0]'
                        : 'text-[#6B4B59] dark:text-[#CBA9B9]'
                    }`}
                  >
                    {shapeHeading}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
