import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { JourneySection } from './components/JourneySection';
import { AboutMeSection } from './components/AboutMeSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { PortraitView } from './components/PortraitView';
import { WorkModal } from './components/WorkModal';
import defaultPortrait from './assets/images/sakib_hossain_portrait_1794417518801.jpg';
import { isValidImageDataUrl } from './utils/imageValidation';

const CUSTOM_PHOTO_STORAGE_KEY = 'sakib_portfolio_custom_photo';

export default function App() {
  const [activeSection, setActiveSection] = useState<'journey' | 'about' | 'works'>('journey');
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [customPhoto, setCustomPhoto] = useState<string>('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_PHOTO_STORAGE_KEY);
      if (saved && isValidImageDataUrl(saved)) {
        setCustomPhoto(saved);
      } else if (saved) {
        localStorage.removeItem(CUSTOM_PHOTO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  useEffect(() => {
    const canonicalHref = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalHref;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalHref;
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const handlePhotoUpload = (dataUrl: string) => {
    if (!isValidImageDataUrl(dataUrl)) return;
    setCustomPhoto(dataUrl);
    try {
      localStorage.setItem(CUSTOM_PHOTO_STORAGE_KEY, dataUrl);
    } catch {
      // Ignore storage quota errors for large images
    }
  };

  const handleResetPhoto = () => {
    setCustomPhoto('');
    try {
      localStorage.removeItem(CUSTOM_PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  };

  const triggerPhotoPicker = () => {
    const uploadBtn = document.querySelector<HTMLButtonElement>('button[title="Upload your photo"]');
    uploadBtn?.click();
  };

  return (
    <div className="min-h-screen lg:h-screen lg:max-h-screen w-full bg-white text-neutral-900 flex flex-col justify-between overflow-x-hidden lg:overflow-hidden selection:bg-neutral-900 selection:text-white">
      {/* 1. Header (Brand Name, Subtitle, Vertical Navigation, Links) */}
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      {/* 2. Main Content Split View (Strictly single-screen 100vh fit on Desktop) */}
      <main className="flex-1 w-full px-6 sm:px-10 lg:px-12 pt-2 sm:pt-4 pb-0 flex flex-col lg:flex-row items-stretch justify-between relative overflow-visible lg:overflow-hidden">
        
        {/* Left Column: Dynamically displays Journey, About Me, or Selected Works */}
        <div className="w-full lg:w-[58%] xl:w-[56%] flex flex-col justify-center pb-6 lg:pb-2 z-10">
          {activeSection === 'journey' && <JourneySection />}
          {activeSection === 'about' && (
            <AboutMeSection onTriggerPhotoUpload={triggerPhotoPicker} />
          )}
          {activeSection === 'works' && (
            <SelectedWorksSection onTriggerPhotoUpload={triggerPhotoPicker} />
          )}
        </div>

        {/* Right Column: Editorial B&W Portrait with Curved Badge + Photo Uploader */}
        <div className="w-full lg:w-[42%] xl:w-[44%] flex flex-col justify-end items-end relative min-h-[320px] lg:min-h-0 overflow-visible">
          <PortraitView
            currentPhoto={customPhoto}
            onPhotoUpload={handlePhotoUpload}
            onResetPhoto={handleResetPhoto}
            onOpenLightbox={() => setIsLightboxOpen(true)}
            onOpenWork={() => setIsWorkOpen(true)}
          />
        </div>
      </main>

      {/* Featured Work Detail Modal */}
      <WorkModal
        isOpen={isWorkOpen}
        onClose={() => setIsWorkOpen(false)}
      />

      {/* Portrait Lightbox Viewer */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portrait Lightbox"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-3 right-3 text-white text-2xl font-light hover:opacity-75 focus:outline-none cursor-pointer"
              aria-label="Close portrait lightbox"
            >
              ✕
            </button>
            <img
              src={customPhoto || defaultPortrait}
              alt="Sakib Hossain Portrait"
              className="max-h-[85vh] w-auto object-contain filter grayscale contrast-110 shadow-2xl"
            />
            <div className="text-neutral-400 text-xs mt-3 font-mono">
              Sakib Hossain · Monochrome Editorial Studio Portrait
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
