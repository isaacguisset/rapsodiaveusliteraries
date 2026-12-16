import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

export interface LightboxImage {
  src: string;
  fullSrc?: string;
  alt?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null && images[index] !== undefined;
  const current = isOpen && index !== null ? images[index] : null;

  useEffect(() => {
    if (!isOpen || index === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length);
      if (e.key === 'ArrowLeft')
        onNavigate((index - 1 + images.length) % images.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, index, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#161412]/96 text-[#F4EFE6]"
          onClick={onClose}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between border-b border-[#2E2A25] px-6 py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-mono-archival text-xs tracking-widest text-[#B5AC9C] uppercase">
              Arxiu Fotogràfic · {String(index + 1).padStart(2, '0')} /{' '}
              {String(images.length).padStart(2, '0')}
            </div>
            <button
              onClick={onClose}
              aria-label="Tancar visor"
              className="flex items-center gap-2 border border-[#3B3630] px-3 py-1.5 text-xs tracking-wider uppercase transition-colors hover:border-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#161412]"
            >
              <span>Tancar</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Image viewport */}
          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-10">
            {images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index - 1 + images.length) % images.length);
                }}
                aria-label="Imatge anterior"
                className="absolute left-3 z-10 border border-[#3B3630] bg-[#161412] p-3 text-[#F4EFE6] transition-colors hover:border-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#161412] sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={current.fullSrc || current.src}
              src={current.fullSrc || current.src}
              alt={current.alt || 'Imatge de Rapsòdia Veus Literàries'}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[78vh] max-w-[86vw] border border-[#2E2A25] object-contain"
            />

            {images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((index + 1) % images.length);
                }}
                aria-label="Imatge següent"
                className="absolute right-3 z-10 border border-[#3B3630] bg-[#161412] p-3 text-[#F4EFE6] transition-colors hover:border-[#F4EFE6] hover:bg-[#F4EFE6] hover:text-[#161412] sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Caption bar */}
          {current.alt && (
            <div
              className="border-t border-[#2E2A25] px-6 py-4 text-center font-serif-editorial text-sm italic text-[#D4CBB9]"
              onClick={(e) => e.stopPropagation()}
            >
              {current.alt}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
