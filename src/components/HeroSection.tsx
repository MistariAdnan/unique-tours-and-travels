import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Calendar, Compass, Instagram, Play, Pause } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function HeroSection() {
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const hasHeroVideo = Boolean(siteConfig.hero.videoUrl.trim());

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y <= window.innerHeight) {
        setParallaxOffset(y * 0.22);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleHeroVideo = () => {
    const el = document.getElementById('hero-bg-video') as HTMLVideoElement | null;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setVideoPlaying(true);
    } else {
      el.pause();
      setVideoPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-charcoal-950 text-ivory-50"
    >
      {/* Background Real Kashmir Photography with Parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
      >
        {hasHeroVideo ? (
          <video
            id="hero-bg-video"
            src={siteConfig.hero.videoUrl}
            poster={siteConfig.hero.imageUrl}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={siteConfig.hero.imageUrl}
            alt="Dal Lake Houseboats in Srinagar at dusk"
            className="h-full w-full animate-ken-burns object-cover object-center"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/40 to-forest-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/55 via-transparent to-charcoal-950/35" />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-5 pb-28 pt-28 text-center sm:px-10 sm:pb-24">
        <a
          href={siteConfig.business.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-300/45 bg-charcoal-950/45 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-gold-200 backdrop-blur-md transition hover:border-gold-300 hover:bg-charcoal-950/70 sm:mb-7 sm:px-4 sm:text-[11px] sm:tracking-[0.22em]"
        >
          <Instagram className="h-3.5 w-3.5 shrink-0 text-gold-300" />
          <span>{siteConfig.hero.eyebrow}</span>
        </a>

        <h1 className="max-w-4xl font-serif text-4xl font-normal leading-[1.06] tracking-tight text-ivory-50 sm:text-6xl lg:text-7xl">
          {siteConfig.hero.headlineLine1}
          <span className="mt-2 block italic text-gold-200">
            {siteConfig.hero.headlineLine2}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-ivory-200/95 sm:text-lg">
          {siteConfig.hero.subtitle}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#what-a-view"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gold-400 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-950 shadow-lg shadow-charcoal-950/30 transition-all hover:-translate-y-0.5 hover:bg-gold-300"
          >
            <Compass className="h-4 w-4" />
            <span>{siteConfig.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="#next-trips"
            className="inline-flex items-center gap-2 rounded-full border border-ivory-100/50 bg-charcoal-950/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-50 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-gold-300 hover:bg-ivory-50 hover:text-charcoal-950"
          >
            <Calendar className="h-4 w-4 text-gold-300" />
            <span>{siteConfig.hero.secondaryCta}</span>
          </a>
        </div>

        {/* Real Next Batch Quick-Summary Strip */}
        <a
          href="#next-trips"
          className="mt-12 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-ivory-100/20 bg-charcoal-950/45 px-6 py-3 text-xs tracking-[0.12em] text-ivory-100 backdrop-blur-md transition hover:border-gold-300/60"
        >
          <span>
            <strong className="text-gold-200">Dec 2026:</strong> 13–23 Dec (₹20,999/-)
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-gold-300 sm:inline-block" aria-hidden="true" />
          <span>
            <strong className="text-gold-200">Jan 2027:</strong> 24 Jan–03 Feb (₹22,500/-)
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-gold-300 sm:inline-block" aria-hidden="true" />
          <span>Surat to Surat • Advance ₹5,000/-</span>
        </a>
      </div>

      {hasHeroVideo && (
        <button
          type="button"
          onClick={toggleHeroVideo}
          className="absolute bottom-8 left-6 z-20 inline-flex items-center gap-2 rounded-full border border-ivory-100/30 bg-charcoal-950/50 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-100 backdrop-blur-md hover:border-gold-300"
          aria-label={videoPlaying ? 'Pause background video' : 'Play background video'}
        >
          {videoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{videoPlaying ? 'Pause Film' : 'Play Film'}</span>
        </button>
      )}

      {/* Subtle Scroll Indicator (Desktop/Tablet — avoids mobile sticky bar) */}
      <a
        href="#what-a-view"
        aria-label="Scroll to What a View"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-ivory-200/75 transition hover:text-gold-200 sm:flex"
      >
        <span>Scroll</span>
        <span className="animate-float-slow rounded-full border border-ivory-100/30 p-1.5">
          <ArrowDown className="h-3.5 w-3.5" />
        </span>
      </a>
    </section>
  );
}
