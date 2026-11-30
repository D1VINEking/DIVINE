import { STUDIO_CONFIG } from '../data/promoData';

interface FooterProps {
  onNavigate: (sectionId: string, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#EADCE2] dark:border-[#361F2C] bg-[#F6EFF2]/60 dark:bg-[#1D1218]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-semibold text-[#25131C] dark:text-[#FAF0F4]">
            {STUDIO_CONFIG.business}
          </p>
          <p className="text-sm text-[#6B4B59] dark:text-[#CBA9B9] mt-1">
            December Loyalty Promo · {STUDIO_CONFIG.offerHeadline} · {STUDIO_CONFIG.validWindow}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', '#home');
            }}
            className="text-[#6B4B59] dark:text-[#CBA9B9] hover:text-[#7A1C46] dark:hover:text-[#F49AC0] transition-colors"
          >
            Home
          </a>
          <a
            href="#lookbook"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('lookbook', '#lookbook');
            }}
            className="text-[#6B4B59] dark:text-[#CBA9B9] hover:text-[#7A1C46] dark:hover:text-[#F49AC0] transition-colors"
          >
            Lookbook
          </a>
          <a
            href="#claim"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('claim', '#claim');
            }}
            className="text-[#7A1C46] dark:text-[#F49AC0] hover:underline"
          >
            Claim Offer
          </a>
        </div>
      </div>
    </footer>
  );
}
