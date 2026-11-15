import React, { useState, useRef } from 'react';
import { FeaturedBadge } from './FeaturedBadge';
import defaultPortrait from '../assets/images/sakib_hossain_portrait_1794417518801.jpg';
import {
  isValidImageDataUrl,
  validateImageFile,
} from '../utils/imageValidation';

interface PortraitViewProps {
  onOpenLightbox?: () => void;
  onOpenWork?: () => void;
  currentPhoto?: string;
  onPhotoUpload?: (dataUrl: string) => void;
  onResetPhoto?: () => void;
}

export const PortraitView: React.FC<PortraitViewProps> = ({
  onOpenLightbox,
  onOpenWork,
  currentPhoto,
  onPhotoUpload,
  onResetPhoto,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const safeCustomPhoto = isValidImageDataUrl(currentPhoto) ? currentPhoto : '';
  const activePhoto = safeCustomPhoto || defaultPortrait;
  const isCustomPhoto = Boolean(safeCustomPhoto);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onPhotoUpload) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      setUploadError(validationError);
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && isValidImageDataUrl(reader.result)) {
        onPhotoUpload(reader.result);
      } else {
        setUploadError('Invalid image encoding.');
      }
    };
    reader.onerror = () => {
      setUploadError('Could not read the selected image.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="relative w-full h-full flex items-end justify-end select-none overflow-visible">
      {/* Hidden File Input for Verified Raster Photo Upload */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Background frame with subtle monochrome gradient backdrop if loading */}
      <div className="relative max-h-[56vh] flex items-end justify-end overflow-visible group/photo">
        {/* Curved "FEATURED WORK ↓" Badge placed directly upon the top-left corner of the portrait image */}
        <div className="absolute -top-8 -left-6 sm:-top-11 sm:-left-11 z-30 pointer-events-auto">
          <FeaturedBadge onClick={onOpenWork} />
        </div>

        <img
          key={activePhoto}
          src={activePhoto}
          alt="Sakib Hossain - Lead AI Product & Data Automation"
          loading="eager"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onClick={onOpenLightbox}
          className={`w-auto h-full max-h-[48vh] sm:max-h-[52vh] max-w-[340px] sm:max-w-[420px] object-cover object-top filter grayscale contrast-110 brightness-95 cursor-pointer transition-all duration-500 ease-out hover:contrast-125 ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-98'
          }`}
          title="Click to view full portrait"
        />

        {/* Upload validation error banner (auto-dismissible) */}
        {uploadError && (
          <div
            role="alert"
            className="absolute bottom-12 right-3 z-40 max-w-[240px] bg-white/95 border border-orange-600 px-2.5 py-1.5 text-[11px] font-medium text-neutral-900 shadow-sm flex items-center justify-between gap-2"
          >
            <span>{uploadError}</span>
            <button
              type="button"
              onClick={() => setUploadError(null)}
              className="text-neutral-500 hover:text-neutral-900 cursor-pointer"
              aria-label="Dismiss upload error"
            >
              ✕
            </button>
          </div>
        )}

        {/* Upload Photo Badge on corner of image */}
        <div className="absolute bottom-3 right-3 z-30 flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-900 border border-neutral-200/90 shadow-sm hover:border-neutral-900 transition-all pointer-events-auto">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1 hover:text-orange-600 transition-colors cursor-pointer"
            title="Upload your photo"
          >
            <span>Upload Photo</span>
            <span className="text-[10px]" aria-hidden="true">↑</span>
          </button>
          {isCustomPhoto && onResetPhoto && (
            <button
              type="button"
              onClick={() => {
                setUploadError(null);
                onResetPhoto();
              }}
              className="text-neutral-400 hover:text-neutral-900 ml-1.5 pl-1.5 border-l border-neutral-200 cursor-pointer"
              title="Reset to default portrait"
              aria-label="Reset to default portrait"
            >
              ✕
            </button>
          )}
        </div>

        {/* Fallback container if loading */}
        {!imageLoaded && (
          <div className="w-full h-full min-h-[300px] min-w-[280px] bg-neutral-100 animate-pulse flex items-center justify-center text-neutral-400 text-xs">
            Loading portrait...
          </div>
        )}
      </div>
    </div>
  );
};
