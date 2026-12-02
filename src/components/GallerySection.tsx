import { TouchEvent, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Expand,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function GallerySection() {
  const { ref, isVisible } = useReveal();
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const items = siteConfig.whatAView;
  const visibleItems = showAll ? items : items.slice(0, 4);
  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  const stepItem = (delta: number) => {
    if (items.length === 0) return;
    setVideoEnded(false);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + delta + items.length) % items.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') stepItem(1);
      if (e.key === 'ArrowLeft') stepItem(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const handleOpen = (index: number) => {
    setVideoEnded(false);
    setActiveIndex(index);
  };

  const handlePlayAgain = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setVideoEnded(false);
    void el.play();
  };

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 55) {
      stepItem(diff < 0 ? 1 : -1);
    }
  };

  return (
    <section id="what-a-view" className="bg-ivory-50 py-24 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-ivory-300/70 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest-700">
              Captured on Our Journeys
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-charcoal-900 sm:text-5xl">
              What a View
            </h2>
          </div>
          <p className="text-sm text-charcoal-700">
            Scenic Kashmir photos &amp; videos — tap any card and slide through all views.
          </p>
        </div>

        {/* 2x2 Grid on Mobile, 4 Cards in First Row on Desktop */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {visibleItems.map((item, idx) => {
            const isVideo = item.kind === 'video';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpen(idx)}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-forest-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                aria-label={isVideo ? `Play video: ${item.title}` : `View photo: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.location}`}
                  loading={idx < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent transition-opacity duration-300 ${
                    isVideo ? 'opacity-70 group-hover:opacity-90' : 'opacity-65 group-hover:opacity-95'
                  }`}
                />

                {isVideo ? (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-300/70 bg-charcoal-950/55 text-ivory-50 shadow-xl backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold-400 group-hover:text-charcoal-950">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </span>
                ) : (
                  <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-charcoal-950/55 text-ivory-50 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                )}

                <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-gold-300 sm:text-[10px] sm:tracking-[0.18em]">
                    {isVideo ? `Video • ${item.location}` : item.location}
                  </p>
                  <p className="mt-0.5 font-serif text-base leading-snug text-ivory-50 sm:text-xl">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Explore More Toggle Button */}
        {items.length > 4 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-forest-900/25 bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-900 shadow-sm transition hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50"
            >
              <span>
                {showAll
                  ? 'Show Less'
                  : `Explore More (${items.length - 4} More Views)`}
              </span>
              {showAll ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Unified Lightbox — Slides Smoothly Across All Videos & Photos */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute right-5 top-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory-100/20 bg-charcoal-900/80 text-ivory-50 transition hover:bg-charcoal-800"
            aria-label="Close viewer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepItem(-1);
            }}
            className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory-100/20 bg-charcoal-900/80 text-ivory-50 transition hover:border-gold-300 sm:left-8"
            aria-label="Previous view"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepItem(1);
            }}
            className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory-100/20 bg-charcoal-900/80 text-ivory-50 transition hover:border-gold-300 sm:right-8"
            aria-label="Next view"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="flex max-h-[90vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {activeItem.kind === 'video' ? (
              <div className="relative aspect-[9/16] max-h-[76vh] w-[300px] max-w-[80vw] overflow-hidden rounded-3xl bg-black shadow-2xl ring-1 ring-ivory-100/15 sm:w-[340px]">
                {activeItem.videoUrl ? (
                  <>
                    <video
                      key={activeItem.id}
                      ref={videoRef}
                      src={activeItem.videoUrl}
                      poster={activeItem.image}
                      preload="auto"
                      controls
                      autoPlay
                      playsInline
                      onEnded={() => setVideoEnded(true)}
                      onPlay={() => setVideoEnded(false)}
                      className="h-full w-full object-cover"
                    />

                    {videoEnded && (
                      <div className="absolute inset-0 flex items-center justify-center bg-charcoal-950/65 backdrop-blur-sm">
                        <button
                          type="button"
                          onClick={handlePlayAgain}
                          className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-950 shadow-xl transition hover:bg-gold-300"
                        >
                          <RotateCcw className="h-4 w-4" />
                          <span>Play Again</span>
                        </button>
                      </div>
                    )}
                  </>
                ) : activeItem.shortcode ? (
                  <div
                    className="relative h-[428px] w-[240px] overflow-hidden bg-black"
                    style={{ transform: 'scale(1.28)', transformOrigin: 'top left' }}
                  >
                    <iframe
                      src={`https://www.instagram.com/reel/${activeItem.shortcode}/embed/`}
                      title={activeItem.title}
                      scrolling="no"
                      className="absolute -left-[54px] -top-[58px] h-[720px] w-[350px] border-0 bg-black"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                ) : null}
              </div>
            ) : (
              <img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.title}
                decoding="async"
                className="max-h-[75vh] w-auto max-w-[84vw] rounded-2xl object-contain shadow-2xl"
              />
            )}

            <div className="mt-4 text-center">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold-300">
                {activeItem.location} • {activeIndex + 1} / {items.length}
              </p>
              <p className="mt-1 font-serif text-2xl text-ivory-50">{activeItem.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
