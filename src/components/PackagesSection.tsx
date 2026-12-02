import { Calendar, Check, MapPin, MessageCircle, Train } from 'lucide-react';
import { buildWhatsAppUrl, NextTripItem, siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

interface PackagesSectionProps {
  onSelectTrip: (tripId: string) => void;
}

export function PackagesSection({ onSelectTrip }: PackagesSectionProps) {
  const { ref, isVisible } = useReveal();

  const handleBookClick = (trip: NextTripItem) => {
    onSelectTrip(trip.id);
    document.getElementById('trip-planner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="next-trips" className="border-t border-ivory-200 bg-ivory-50 py-24 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-ivory-300/80 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest-700">
              Upcoming Departures
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-charcoal-900 sm:text-5xl">
              Our Next Trips
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal-700">
            11-day Surat-to-Surat group journeys with meals, hotels, and scenic Kashmir
            sightseeing. Limited seats—reserve with ₹5,000/- advance.
          </p>
        </div>

        {/* 2 Official Upcoming Departures */}
        <div className="grid gap-8 lg:grid-cols-2">
          {siteConfig.nextTrips.map((trip) => {
            const whatsappHref = buildWhatsAppUrl(
              `Hello ${siteConfig.business.name},\nI want to book seats for "${trip.title}" (${trip.tripDates} • ${trip.fullPrice}).\nPlease share seat availability and booking steps.`
            );

            return (
              <article
                key={trip.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-ivory-300 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 hover:shadow-xl"
              >
                {/* Cover */}
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-950 sm:aspect-[16/9]">
                  <img
                    src={trip.image}
                    alt={`${trip.title} — ${trip.tripDates}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/20 to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full bg-gold-400 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-950">
                    {trip.badge}
                  </div>

                  <div className="absolute bottom-5 left-6 right-6 text-ivory-50">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gold-200">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {trip.tripDates}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Train className="h-3.5 w-3.5" />
                        {trip.duration}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-3xl font-medium text-ivory-50 sm:text-4xl">
                      {trip.title}
                    </h3>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    {/* Pricing Banner */}
                    <div className="grid grid-cols-2 gap-4 rounded-2xl border border-ivory-200 bg-ivory-50 p-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-700">
                          Full Package
                        </p>
                        <p className="mt-0.5 font-serif text-3xl font-semibold text-charcoal-900">
                          {trip.fullPrice}
                        </p>
                      </div>
                      <div className="border-l border-ivory-300 pl-4">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-700">
                          Advance Booking
                        </p>
                        <p className="mt-0.5 font-serif text-3xl font-semibold text-forest-900">
                          {trip.advanceBooking}
                        </p>
                      </div>
                    </div>

                    {/* Inclusions */}
                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest-800">
                        Package Inclusions
                      </p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {trip.inclusions.map((inc) => (
                          <li
                            key={inc}
                            className="flex items-start gap-2 text-xs leading-relaxed text-charcoal-700"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-700" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Attractions */}
                    <div className="mt-6 border-t border-ivory-200 pt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest-800">
                        Attractions Covered
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {trip.attractions.map((place) => (
                          <span
                            key={place}
                            className="inline-flex items-center gap-1 rounded-full border border-ivory-300 bg-ivory-50 px-2.5 py-1 text-[11px] text-charcoal-800"
                          >
                            <MapPin className="h-2.5 w-2.5 text-gold-600" />
                            {place}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-col gap-3 border-t border-ivory-200 pt-5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => handleBookClick(trip)}
                      className="inline-flex flex-1 items-center justify-center rounded-full bg-forest-900 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-50 transition hover:bg-forest-800"
                    >
                      Book This Trip
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-forest-900/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-900 transition hover:border-forest-900 hover:bg-forest-900 hover:text-ivory-50"
                    >
                      <MessageCircle className="h-4 w-4 text-gold-600" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
