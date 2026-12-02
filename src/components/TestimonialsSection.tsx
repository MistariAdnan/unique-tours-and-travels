import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Play,
  Quote,
  RotateCcw,
} from 'lucide-react';
import { ReviewReelItem, siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

function NativeReelCard({ reel }: { reel: ReviewReelItem }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  const startOrReplay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    setHasStarted(true);
    setHasEnded(false);
    void el.play();
  };

  return (
    <div className="relative h-[520px] w-full bg-black sm:h-[540px]">
      <video
        ref={videoRef}
        src={reel.videoUrl}
        poster={reel.posterUrl}
        preload="metadata"
        playsInline
        controls={hasStarted && !hasEnded}
        onEnded={() => setHasEnded(true)}
        onPlay={() => {
          setHasStarted(true);
          setHasEnded(false);
        }}
        className="h-full w-full object-cover"
      />

      {!hasStarted && (
        <button
          type="button"
          onClick={startOrReplay}
          aria-label={`Play ${reel.title}`}
          className="group absolute inset-0 flex flex-col items-center justify-center bg-charcoal-950/35 text-ivory-50 transition hover:bg-charcoal-950/45"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-300/75 bg-charcoal-950/60 shadow-2xl backdrop-blur-md transition-transform group-hover:scale-110 group-hover:bg-gold-400 group-hover:text-charcoal-950">
            <Play className="ml-0.5 h-7 w-7 fill-current" />
          </span>
          <span className="mt-3 rounded-full bg-charcoal-950/65 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-100 backdrop-blur-md">
            {reel.title}
          </span>
        </button>
      )}

      {hasEnded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal-950/65 backdrop-blur-sm">
          <button
            type="button"
            onClick={startOrReplay}
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-950 shadow-xl transition hover:bg-gold-300"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function TestimonialsSection() {
  const { ref, isVisible } = useReveal();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const verifiedReviews = siteConfig.writtenReviews.filter(
    (r) => !r.isPlaceholder && r.quote.trim().length > 0
  );
  const highlights = siteConfig.trustHighlights;
  const slideCount = verifiedReviews.length > 0 ? verifiedReviews.length : highlights.length;

  const scrollToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track || slideCount === 0) return;
    const bounded = (index + slideCount) % slideCount;
    const card = track.children[bounded] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    });
    setActiveSlide(bounded);
  };

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % slideCount;
        const track = trackRef.current;
        const card = track?.children[next] as HTMLElement | undefined;
        if (track && card) {
          track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
        }
        return next;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.children[0] as HTMLElement | undefined;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 24;
    if (step > 0) {
      const idx = Math.round(track.scrollLeft / step);
      setActiveSlide(Math.max(0, Math.min(slideCount - 1, idx)));
    }
  };

  return (
    <section
      id="reviews"
      className="border-t border-ivory-200 bg-ivory-50 py-24 sm:py-28"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-ivory-300/70 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest-700">
              Reviews &amp; Real Journey Reels
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-charcoal-900 sm:text-5xl">
              Moments &amp; proof from our Kashmir trips.
            </h2>
          </div>

          <a
            href={siteConfig.business.instagramReelsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-forest-900/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50"
          >
            <Instagram className="h-4 w-4 text-gold-600" />
            <span>{siteConfig.business.instagramHandle}</span>
          </a>
        </div>

        {/* Horizontal Sliding Carousel */}
        <div
          className="mb-14"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest-800">
              {verifiedReviews.length > 0
                ? 'Verified Guest Reviews'
                : 'Why Travellers Trust Unique Tour & Travels'}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-white text-charcoal-800 transition hover:border-forest-800 hover:text-forest-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-white text-charcoal-800 transition hover:border-forest-800 hover:text-forest-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {verifiedReviews.length > 0
              ? verifiedReviews.map((item) => (
                  <article
                    key={item.id}
                    className="flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-ivory-300/80 bg-white p-7 shadow-sm sm:w-[48%] lg:w-[32%]"
                  >
                    <div>
                      <Quote className="h-6 w-6 text-gold-500" />
                      <p className="mt-5 font-serif text-xl leading-relaxed text-charcoal-800">
                        “{item.quote}”
                      </p>
                    </div>
                    <div className="mt-6 border-t border-ivory-200 pt-4">
                      <p className="text-sm font-semibold text-charcoal-900">
                        {item.guestLabel}
                      </p>
                      <p className="mt-0.5 text-xs text-forest-700">{item.tripLabel}</p>
                    </div>
                  </article>
                ))
              : highlights.map((item) => (
                  <article
                    key={item.id}
                    className="flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-ivory-300/80 bg-white p-7 shadow-sm sm:w-[48%] lg:w-[32%]"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-forest-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-800">
                        {item.metric}
                      </span>
                      <h3 className="mt-4 font-serif text-2xl font-medium text-charcoal-900">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal-700">
                        {item.summary}
                      </p>
                    </div>

                    {item.reelUrl && (
                      <div className="mt-5 border-t border-ivory-200 pt-4">
                        <a
                          href={item.reelUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest-800 hover:text-gold-600"
                        >
                          <Instagram className="h-3.5 w-3.5" />
                          <span>View on Instagram</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
          </div>

          {/* Slide Dots */}
          <div className="mt-4 flex justify-center gap-2">
            {Array.from({ length: slideCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Show highlight ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  activeSlide === idx ? 'w-7 bg-forest-900' : 'w-2 bg-ivory-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 3 Journey Reels (Swipeable on Mobile, Balanced 3-Column Grid on Desktop) */}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {siteConfig.reviewReels.map((reel) => (
            <div
              key={reel.id}
              className="w-[85%] shrink-0 snap-start overflow-hidden rounded-3xl border border-ivory-300/80 bg-white shadow-sm sm:w-auto"
            >
              {reel.videoUrl ? (
                <NativeReelCard reel={reel} />
              ) : (
                <div className="h-[520px] w-full overflow-hidden bg-ivory-50 sm:h-[540px]">
                  <iframe
                    src={reel.embedUrl}
                    title={reel.title}
                    scrolling="no"
                    className="h-full w-full border-0"
                    loading="eager"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
