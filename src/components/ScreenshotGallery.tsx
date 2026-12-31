import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Smartphone,
  X,
} from 'lucide-react';

interface ScreenshotGalleryProps {
  appName: string;
  screenshots: string[];
}

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({
  appName,
  screenshots,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [appName]);

  const total = screenshots.length;

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Keyboard navigation (ArrowLeft / ArrowRight / Escape)
  useEffect(() => {
    if (total === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, lightboxOpen, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
  };

  if (total === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#39FF88]/25 bg-[#0D0F0D] px-6 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#39FF88]/25 bg-[#39FF88]/10 text-[#39FF88]">
          <Smartphone className="h-7 w-7" />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-white">
          App Screenshots Coming Soon
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
          Screenshots for {appName} are not yet uploaded. You can still inspect the
          architecture, features, and APK build details below.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-2xl border border-white/10 bg-[#0D0F0D] p-4 sm:p-6 lg:p-8">
        {/* Header bar */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              App Screenshots
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">
              Screen {activeIndex + 1} of {total} &bull; Click image to enlarge
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#121512] text-zinc-200 transition-all hover:border-[#39FF88]/60 hover:text-[#39FF88]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#121512] text-zinc-200 transition-all hover:border-[#39FF88]/60 hover:text-[#39FF88]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Prominent Screenshot Stage */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-2xl border border-white/8 bg-[#050505] px-4 py-6 sm:min-h-[540px]"
        >
          <AnimatePresence mode="wait">
            <motion.button
              key={screenshots[activeIndex]}
              type="button"
              onClick={() => setLightboxOpen(true)}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              aria-label={`Open ${appName} screenshot ${activeIndex + 1} in lightbox`}
              className="group relative flex items-center justify-center focus:outline-none"
            >
              <img
                src={screenshots[activeIndex]}
                alt={`${appName} screenshot ${activeIndex + 1}`}
                loading="eager"
                className="max-h-[480px] w-auto rounded-2xl border border-white/10 object-contain shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-[1.015] sm:max-h-[540px]"
              />
              <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1.5 font-mono text-[11px] text-zinc-200 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5 text-[#39FF88]" />
                Zoom
              </span>
            </motion.button>
          </AnimatePresence>
        </div>

        {/* Clickable Pagination Indicators */}
        <div
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Screenshot pagination"
        >
          {screenshots.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show screenshot ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-7 bg-[#39FF88] shadow-[0_0_10px_rgba(57,255,136,0.5)]'
                    : 'w-2.5 bg-zinc-700 hover:bg-zinc-500'
                }`}
              />
            );
          })}
        </div>

        {/* Play-Store-style Horizontal Thumbnail Strip */}
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
          {screenshots.map((src, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Select thumbnail ${index + 1}`}
                className={`relative shrink-0 overflow-hidden rounded-xl border transition-all duration-200 ${
                  isActive
                    ? 'border-[#39FF88] ring-2 ring-[#39FF88]/30'
                    : 'border-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt={`${appName} thumbnail ${index + 1}`}
                  loading="lazy"
                  className="h-24 w-auto object-contain bg-[#050505]"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${appName} screenshot preview`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close screenshot preview"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#121512] text-zinc-200 transition-colors hover:border-[#39FF88] hover:text-[#39FF88]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous screenshot in lightbox"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#121512]/90 text-zinc-200 transition-colors hover:border-[#39FF88] hover:text-[#39FF88] sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={screenshots[activeIndex]}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-[90vw] flex-col items-center"
            >
              <img
                src={screenshots[activeIndex]}
                alt={`${appName} enlarged screenshot ${activeIndex + 1}`}
                className="max-h-[82vh] w-auto rounded-2xl border border-white/15 object-contain shadow-2xl"
              />
              <p className="mt-3 font-mono text-xs text-zinc-400">
                {appName} &mdash; {activeIndex + 1} / {total}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next screenshot in lightbox"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#121512]/90 text-zinc-200 transition-colors hover:border-[#39FF88] hover:text-[#39FF88] sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
