import { ArrowRight, Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

export function FinalCtaAndFooter() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.business.name} (${siteConfig.business.instagramHandle}), I would like to plan a Kashmir trip.`
  );

  return (
    <>
      {/* Final Conversion Banner */}
      <section className="relative overflow-hidden bg-charcoal-950 py-28 text-ivory-50 sm:py-32">
        <img
          src={siteConfig.finalCta.imageUrl}
          alt="Twilight over snow-capped Kashmir valley mountains"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-charcoal-950/60 to-charcoal-950/70" />

        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
            {siteConfig.business.name}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-ivory-50 sm:text-6xl">
            {siteConfig.finalCta.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ivory-200/90 sm:text-base">
            {siteConfig.finalCta.subtext}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#trip-planner"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold-400 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-950 shadow-xl transition hover:-translate-y-0.5 hover:bg-gold-300"
            >
              <span>{siteConfig.finalCta.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ivory-100/40 bg-charcoal-950/45 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-50 backdrop-blur-md transition hover:border-gold-300 hover:bg-ivory-50 hover:text-charcoal-950"
            >
              <MessageCircle className="h-4 w-4 text-gold-300" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Minimal Luxury Footer */}
      <footer className="border-t border-ivory-100/10 bg-forest-950 text-ivory-200">
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-8 sm:pb-16">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/35 bg-forest-900 text-gold-300">
                  <svg
                    viewBox="0 0 32 32"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 22 L12 10 L17 17 L21 12 L28 22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M5 25.5 C10 24, 22 24, 27 25.5" strokeLinecap="round" />
                    <circle cx="22.5" cy="8.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-ivory-50">
                    {siteConfig.business.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-300">
                    {siteConfig.business.tagline}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory-100/20 px-4 py-2 text-xs font-medium text-ivory-100 transition hover:border-gold-300 hover:text-gold-200"
                >
                  <Instagram className="h-4 w-4 text-gold-300" />
                  <span>{siteConfig.business.instagramHandle}</span>
                </a>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-4 py-2 text-xs font-semibold text-charcoal-950 transition hover:bg-gold-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="sm:col-span-6 lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'What a View', href: '#what-a-view' },
                  { label: 'Our Next Trips', href: '#next-trips' },
                  { label: 'Book Your Seat', href: '#trip-planner' },
                  { label: 'FAQ', href: '#faq' },
                  { label: 'Reviews & Reels', href: '#reviews' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-ivory-200/80 transition hover:text-gold-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                Contact
              </p>
              <ul className="mt-4 space-y-3.5 text-sm text-ivory-200/80">
                {siteConfig.business.contacts.map((person) => (
                  <li key={person.phone} className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    <span>
                      {person.name}: {person.phone}
                    </span>
                  </li>
                ))}
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <span>{siteConfig.business.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <span>{siteConfig.business.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory-100/10 pt-8 text-xs text-ivory-200/60 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.business.name}.
            </p>
            <a
              href={siteConfig.business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-300 hover:underline"
            >
              {siteConfig.business.instagramHandle}
            </a>
          </div>
        </div>
      </footer>

      {/* Desktop Floating WhatsApp CTA */}
      <a
        href={directWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.business.name} on WhatsApp`}
        className="fixed bottom-7 right-7 z-40 hidden items-center gap-2.5 rounded-full border border-gold-300/60 bg-forest-900 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 shadow-2xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-800 sm:inline-flex"
      >
        <MessageCircle className="h-4 w-4 text-gold-300" />
        <span>Book on WhatsApp</span>
      </a>

      {/* Mobile Sticky Action Bar (Built for Instagram Bio Traffic) */}
      <div className="fixed inset-x-4 bottom-4 z-40 flex items-center gap-2 rounded-full border border-ivory-300/80 bg-ivory-50/95 p-1.5 shadow-2xl backdrop-blur-md sm:hidden">
        <a
          href="#trip-planner"
          className="flex-1 rounded-full bg-forest-900 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory-50"
        >
          Book Seat (₹5,000)
        </a>
        <a
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold-400 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-950"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
