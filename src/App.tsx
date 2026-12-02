/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { ClaimOfferSection } from './components/ClaimOfferSection';
import { EligibilitySection } from './components/EligibilitySection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LookbookSection } from './components/LookbookSection';
import { LookModal } from './components/LookModal';
import { Navbar } from './components/Navbar';
import { NailLook } from './data/promoData';

function getInitialDarkPreference(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem('layo-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkPreference);
  const [activeHash, setActiveHash] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.hash || '#home' : '#home'
  );
  const [selectedLookId, setSelectedLookId] = useState<string>('');
  const [inspectedLook, setInspectedLook] = useState<NailLook | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('layo-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [isDark]);

  const navigateTo = (sectionId: string, hash?: string, focusName = false) => {
    const targetHash = hash || `#${sectionId}`;
    setActiveHash(targetHash);
    if (window.location.hash !== targetHash) {
      try {
        window.history.replaceState(null, '', targetHash);
      } catch {
        window.location.hash = targetHash;
      }
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusName) {
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 420);
    }
  };

  useEffect(() => {
    const handleHashChange = () => {
      const currentHash = window.location.hash || '#home';
      setActiveHash(currentHash);
      const id = currentHash.replace('#', '');
      if (id) {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (window.location.hash && window.location.hash !== '#home') {
      const id = window.location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectLookForClaim = (look: NailLook) => {
    setSelectedLookId(look.id);
    navigateTo('claim', '#claim', true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F7] text-[#25131C] dark:bg-[#170E13] dark:text-[#FAF0F4] transition-colors">
      <Navbar
        activeHash={activeHash}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={(id, hash) => navigateTo(id, hash, id === 'claim')}
      />

      <main className="flex-1">
        <HeroSection
          onClaimOffer={(look) => {
            if (look) setSelectedLookId(look.id);
            navigateTo('claim', '#claim', true);
          }}
          onExploreLookbook={() => navigateTo('lookbook', '#lookbook')}
        />

        <LookbookSection
          selectedLookId={selectedLookId}
          onSelectLookForClaim={handleSelectLookForClaim}
          onInspectLook={setInspectedLook}
        />

        <EligibilitySection onJumpToClaim={() => navigateTo('claim', '#claim', true)} />

        <ClaimOfferSection
          selectedLookId={selectedLookId}
          onChangeSelectedLook={setSelectedLookId}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onNavigate={(id, hash) => navigateTo(id, hash, id === 'claim')} />

      <LookModal
        look={inspectedLook}
        isSelected={inspectedLook ? selectedLookId === inspectedLook.id : false}
        onClose={() => setInspectedLook(null)}
        onSelectForClaim={handleSelectLookForClaim}
      />
    </div>
  );
}
