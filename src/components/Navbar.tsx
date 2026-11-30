import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { STUDIO_CONFIG } from '../data/promoData';

interface NavbarProps {
  activeHash: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string, hash?: string) => void;
}

export function Navbar({ activeHash, isDark, onToggleTheme, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string, hash: string) => {
    setMobileOpen(false);
    onNavigate(sectionId, hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EADCE2] dark:border-[#361F2C] bg-[#FBF8F7]/92 dark:bg-[#170E13]/92 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', '#home');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#25131C] dark:text-[#FAF0F4] whitespace-nowrap shrink-0"
        >
          {STUDIO_CONFIG.business}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', '#home');
            }}
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-2 ${
              activeHash !== '#claim'
                ? 'text-[#7A1C46] dark:text-[#F49AC0]'
                : 'text-[#6B4B59] dark:text-[#CBA9B9] hover:text-[#25131C] dark:hover:text-[#FAF0F4]'
            }`}
          >
            Home
          </a>
          <a
            href="#lookbook"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('lookbook', '#lookbook');
            }}
            className="text-sm font-medium text-[#6B4B59] dark:text-[#CBA9B9] hover:text-[#25131C] dark:hover:text-[#FAF0F4] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Lookbook
          </a>
          <a
            href="#eligibility"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('eligibility', '#eligibility');
            }}
            className="text-sm font-medium text-[#6B4B59] dark:text-[#CBA9B9] hover:text-[#25131C] dark:hover:text-[#FAF0F4] transition-colors whitespace-nowrap shrink-0 py-2"
          >
            December Perk
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#EADCE2] dark:border-[#3D2331] bg-white dark:bg-[#22141C] text-[#4E2F3E] dark:text-[#E9CBD9] hover:border-[#C99EB2] dark:hover:border-[#6A3D55] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
          </button>

          <a
            href="#claim"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('claim', '#claim');
            }}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-[#7A1C46] hover:bg-[#611437] dark:bg-[#F49AC0] dark:hover:bg-[#F7B2CE] text-white dark:text-[#170E13] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Claim 15% Off
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-[#EADCE2] dark:border-[#3D2331] bg-white dark:bg-[#22141C] text-[#25131C] dark:text-[#FAF0F4] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#EADCE2] dark:border-[#361F2C] bg-[#FBF8F7] dark:bg-[#170E13] px-5 py-4 space-y-2">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', '#home');
            }}
            className="flex items-center min-h-[44px] text-base font-medium text-[#25131C] dark:text-[#FAF0F4]"
          >
            Home
          </a>
          <a
            href="#lookbook"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('lookbook', '#lookbook');
            }}
            className="flex items-center min-h-[44px] text-base font-medium text-[#25131C] dark:text-[#FAF0F4]"
          >
            Lookbook
          </a>
          <a
            href="#eligibility"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('eligibility', '#eligibility');
            }}
            className="flex items-center min-h-[44px] text-base font-medium text-[#25131C] dark:text-[#FAF0F4]"
          >
            December Perk
          </a>
          <a
            href="#claim"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('claim', '#claim');
            }}
            className="mt-2 flex items-center justify-center min-h-[44px] w-full rounded-lg bg-[#7A1C46] dark:bg-[#F49AC0] text-white dark:text-[#170E13] text-sm font-semibold"
          >
            Claim 15% Off
          </a>
        </div>
      )}
    </header>
  );
}
