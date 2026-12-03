import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { JourneySection } from './components/JourneySection';
import { AboutMeSection } from './components/AboutMeSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { PortraitView, PORTRAIT_ALT, PORTRAIT_SRC } from './components/PortraitView';
import { WorkModal } from './components/WorkModal';
import { PERSONAL_INFO } from './data/cvData';
import { useDialog } from './hooks/useDialog';
import type { SectionId } from './types';

const SECTIONS: SectionId[] = ['journey', 'about', 'works'];
const SECTION_TITLES: Record<SectionId, string> = {
  journey: `${PERSONAL_INFO.name} · ${PERSONAL_INFO.role}`,
  about: `About · ${PERSONAL_INFO.name}`,
  works: `Writing & Work · ${PERSONAL_INFO.name}`,
};

const sectionFromHash = (): SectionId => {
  const id = window.location.hash.replace('#', '') as SectionId;
  return SECTIONS.includes(id) ? id : 'journey';
};

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(sectionFromHash);
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Keep section <-> URL hash in sync so sections are linkable and Back works.
  useEffect(() => {
    const onHashChange = () => {
      const raw = window.location.hash.replace('#', '');
      // Ignore in-page anchors such as the "#main" skip link.
      if (raw === '' || SECTIONS.includes(raw as SectionId)) setActiveSection(sectionFromHash());
    };
    window.addEventListener('popstate', onHashChange);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  useEffect(() => {
    document.title = SECTION_TITLES[activeSection];
  }, [activeSection]);

  const selectSection = useCallback((id: SectionId) => {
    if (id === 'journey') {
      history.pushState(null, '', window.location.pathname + window.location.search);
    } else {
      history.pushState(null, '', `#${id}`);
    }
    setActiveSection(id);
    // On mobile the content sits below the fold: bring it into view.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      document.getElementById('main')?.scrollIntoView({ block: 'start' });
    }
  }, []);

  const closeLightbox = useCallback(() => setIsLightboxOpen(false), []);
  const closeWork = useCallback(() => setIsWorkOpen(false), []);
  const lightboxRef = useDialog<HTMLDivElement>(isLightboxOpen, closeLightbox);

  return (
    <div className="min-h-dvh lg:h-dvh w-full bg-paper text-ink flex flex-col overflow-x-hidden lg:overflow-hidden selection:bg-ink selection:text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <Header activeSection={activeSection} onSelectSection={selectSection} />

      <main
        id="main"
        className="flex-1 min-h-0 w-full px-5 sm:px-10 lg:px-12 pt-6 sm:pt-4 flex flex-col lg:flex-row items-stretch justify-between gap-y-10 scroll-mt-4"
      >
        <div key={activeSection} className="w-full lg:w-[58%] xl:w-[56%] flex flex-col justify-center lg:pb-2 z-10">
          {activeSection === 'journey' && <JourneySection />}
          {activeSection === 'about' && <AboutMeSection />}
          {activeSection === 'works' && <SelectedWorksSection />}
        </div>

        <div className="w-full lg:w-[42%] xl:w-[44%] flex flex-col justify-end items-end">
          <PortraitView onOpenLightbox={() => setIsLightboxOpen(true)} onOpenWork={() => setIsWorkOpen(true)} />
        </div>
      </main>

      <WorkModal isOpen={isWorkOpen} onClose={closeWork} />

      {isLightboxOpen && (
        <div
          className="overlay-enter fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          onClick={closeLightbox}
        >
          <div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label="Portrait of Sakib Hossain"
            tabIndex={-1}
            className="relative max-w-4xl max-h-[92vh] flex flex-col items-center focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center bg-black/40 text-white text-xl hover:bg-black/70 transition-colors cursor-pointer"
              aria-label="Close portrait"
            >
              <span aria-hidden="true">✕</span>
            </button>
            <picture>
              <source srcSet={PORTRAIT_SRC.webp} type="image/webp" />
              <img
                src={PORTRAIT_SRC.jpg}
                alt={PORTRAIT_ALT}
                width={PORTRAIT_SRC.width}
                height={PORTRAIT_SRC.height}
                className="max-h-[85vh] w-auto object-contain shadow-2xl"
              />
            </picture>
          </div>
        </div>
      )}
    </div>
  );
}
