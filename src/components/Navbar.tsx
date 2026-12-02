import { useEffect, useState } from 'react';
import { Instagram, Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'What a View', href: '#what-a-view' },
  { label: 'Our Next Trips', href: '#next-trips' },
  { label: 'Book Seat', href: '#trip-planner' },
  { label: 'Reviews', href: '#reviews' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.business.name}, I saw your Kashmir showcase and would love to enquire about a trip.`
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-ivory-300/60 bg-ivory-50/95 py-3.5 shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-charcoal-950/75 via-charcoal-950/35 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Bespoke Brand Crest + Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${siteConfig.business.name} Home`}
        >
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
              scrolled
                ? 'border-forest-800/25 bg-forest-900 text-gold-300'
                : 'border-ivory-100/35 bg-charcoal-950/45 text-gold-300 backdrop-blur-sm'
            }`}
          >
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M4 22 L12 10 L17 17 L21 12 L28 22" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M5 25.5 C10 24, 22 24, 27 25.5" strokeLinecap="round" />
              <circle cx="22.5" cy="8.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span
              className={`font-serif text-lg font-semibold tracking-wide transition-colors sm:text-xl ${
                scrolled ? 'text-charcoal-900' : 'text-ivory-50'
              }`}
            >
              {siteConfig.business.name}
            </span>
            <span
              className={`text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
                scrolled ? 'text-forest-700' : 'text-gold-200'
              }`}
            >
              {siteConfig.business.instagramHandle}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                scrolled
                  ? 'text-charcoal-700 hover:text-forest-800'
                  : 'text-ivory-100/90 hover:text-gold-200'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
              scrolled
                ? 'border-charcoal-900/15 text-charcoal-800 hover:border-forest-700 hover:text-forest-800'
                : 'border-ivory-100/30 text-ivory-50 hover:border-gold-300 hover:text-gold-200'
            }`}
            aria-label={`Visit ${siteConfig.business.instagramHandle} on Instagram`}
            title={`Instagram ${siteConfig.business.instagramHandle}`}
          >
            <Instagram className="h-4 w-4" />
          </a>

          <a
            href="#trip-planner"
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
              scrolled
                ? 'bg-forest-900 text-ivory-50 hover:bg-forest-800'
                : 'border border-gold-300/60 bg-gold-400/20 text-ivory-50 backdrop-blur-sm hover:bg-gold-400 hover:text-charcoal-950'
            }`}
          >
            Plan My Trip
          </a>

          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-950 transition hover:bg-gold-300"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
            scrolled
              ? 'border-charcoal-900/15 text-charcoal-900'
              : 'border-ivory-100/30 bg-charcoal-950/35 text-ivory-50'
          }`}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-ivory-200 bg-ivory-50 px-6 pb-7 pt-5 shadow-2xl lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-ivory-200 pb-2.5 text-sm font-medium uppercase tracking-[0.16em] text-charcoal-800 hover:text-forest-800"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <a
                href="#trip-planner"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-forest-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory-50"
              >
                Plan My Trip
              </a>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-400 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal-950"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
            <a
              href={siteConfig.business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 text-xs font-medium text-forest-800"
            >
              <Instagram className="h-4 w-4" />
              Follow {siteConfig.business.instagramHandle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
