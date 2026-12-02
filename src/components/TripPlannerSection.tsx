import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

interface TripPlannerSectionProps {
  selectedTripId: string;
}

const TRAVEL_TYPES = ['Couple', 'Family', 'Friends', 'Solo'] as const;
const STAY_COACH_OPTIONS = [
  'Standard (4-Person Sharing Room + Sleeper Train)',
  'Couple Room Upgrade (Extra Charges)',
  'AC Train Ticket Upgrade (Extra Charges)',
  'Couple Room + AC Train Ticket (Extra Charges)',
] as const;

const BATCH_PRICING: Record<string, { label: string; perSeat: number }> = {
  'kashmir-dec-2026': {
    label: 'Kashmir Tour 2026 (13 Dec 2026 to 23 Dec 2026 • ₹20,999/-)',
    perSeat: 20999,
  },
  'kashmir-jan-2027': {
    label: 'Kashmir Tour 2027 (24 Jan 2027 to 03 Feb 2027 • ₹22,500/-)',
    perSeat: 22500,
  },
};

export function TripPlannerSection({ selectedTripId }: TripPlannerSectionProps) {
  const { ref, isVisible } = useReveal();

  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [tripChoice, setTripChoice] = useState<string>(
    BATCH_PRICING['kashmir-dec-2026'].label
  );
  const [travellers, setTravellers] = useState(2);
  const [travelType, setTravelType] = useState<string>('Family');
  const [stayOption, setStayOption] = useState<string>(STAY_COACH_OPTIONS[0]);
  const [requirements, setRequirements] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  useEffect(() => {
    const found = BATCH_PRICING[selectedTripId];
    if (found) setTripChoice(found.label);
  }, [selectedTripId]);

  const activeBatchPricing = useMemo(() => {
    return Object.values(BATCH_PRICING).find((b) => b.label === tripChoice) ?? null;
  }, [tripChoice]);

  const advanceTotal = travellers * 5000;
  const fullPackageTotal = activeBatchPricing ? travellers * activeBatchPricing.perSeat : null;

  const formattedMessage = useMemo(() => {
    return [
      `Hello ${siteConfig.business.name} (${siteConfig.business.instagramHandle}),`,
      `I would like to reserve seats for:`,
      ``,
      `• Name: ${name.trim()}`,
      `• WhatsApp: ${whatsapp.trim()}`,
      `• Selected Trip: ${tripChoice}`,
      `• Seats: ${travellers}`,
      `• Travel Type: ${travelType}`,
      `• Room & Train Preference: ${stayOption}`,
      `• Advance Estimate: ₹${advanceTotal.toLocaleString('en-IN')}/- (₹5,000 × ${travellers})`,
      requirements.trim() ? `• Notes: ${requirements.trim()}` : null,
      ``,
      `Please confirm seat availability and booking steps.`,
    ]
      .filter((line) => line !== null)
      .join('\n');
  }, [advanceTotal, name, requirements, stayOption, travelType, travellers, tripChoice, whatsapp]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    const digits = whatsapp.replace(/\D/g, '');
    if (digits.length < 8) {
      nextErrors.whatsapp = 'Please enter a valid WhatsApp number.';
    }
    if (travellers < 1) {
      nextErrors.travellers = 'Select at least 1 seat.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const url = buildWhatsAppUrl(formattedMessage);
    setSubmittedMessage(formattedMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="trip-planner"
      className="border-t border-ivory-200 bg-ivory-50 py-20 text-charcoal-900 sm:py-24"
    >
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Direct Booking & Call/WhatsApp Actions */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest-700">
              Reserve Your Seat
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-charcoal-900 sm:text-5xl">
              Book your Kashmir tour with ₹5,000/- advance.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal-700 sm:text-base">
              Pick your batch and number of seats to generate an instant WhatsApp booking
              request directly with Museb Intwala &amp; Akram Intwala.
            </p>

            {/* Direct Clickable Organizer Cards */}
            <div className="mt-8 space-y-3 border-t border-ivory-200 pt-7">
              {siteConfig.business.contacts.map((person) => (
                <div
                  key={person.phone}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ivory-300/80 bg-white px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-charcoal-900">{person.name}</p>
                    <p className="text-xs text-charcoal-700">{person.phone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-ivory-300 px-3 py-1.5 text-xs font-medium text-charcoal-800 transition hover:border-forest-800 hover:text-forest-900"
                    >
                      <Phone className="h-3.5 w-3.5 text-forest-800" />
                      <span>Call</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${person.name} (${siteConfig.business.name}), I want to enquire about your upcoming Kashmir tour.`,
                        person.whatsappDigits
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-forest-900 px-3 py-1.5 text-xs font-medium text-ivory-50 transition hover:bg-forest-800"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-gold-300" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-3 pt-2 text-sm text-charcoal-700">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-800" />
                <span>{siteConfig.business.address}</span>
              </div>
            </div>
          </div>

          {/* Right Form (No Preferred Destinations) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-ivory-300/80 bg-white p-6 text-charcoal-900 shadow-sm sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="planner-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700"
                  >
                    Full Name *
                  </label>
                  <input
                    id="planner-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                    }}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-ivory-300 bg-ivory-50/50 px-4 py-3 text-sm text-charcoal-900 outline-none transition focus:border-forest-800 focus:bg-white focus:ring-2 focus:ring-forest-800/15"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="planner-whatsapp"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="planner-whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(e.target.value);
                      if (errors.whatsapp) setErrors((p) => ({ ...p, whatsapp: '' }));
                    }}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-2 w-full rounded-xl border border-ivory-300 bg-ivory-50/50 px-4 py-3 text-sm text-charcoal-900 outline-none transition focus:border-forest-800 focus:bg-white focus:ring-2 focus:ring-forest-800/15"
                  />
                  {errors.whatsapp && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.whatsapp}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="planner-trip"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700"
                  >
                    Select Tour Batch
                  </label>
                  <select
                    id="planner-trip"
                    value={tripChoice}
                    onChange={(e) => setTripChoice(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-ivory-300 bg-ivory-50/50 px-4 py-3 text-sm text-charcoal-900 outline-none transition focus:border-forest-800 focus:bg-white focus:ring-2 focus:ring-forest-800/15"
                  >
                    {Object.values(BATCH_PRICING).map((b) => (
                      <option key={b.label} value={b.label}>
                        {b.label}
                      </option>
                    ))}
                    <option value="Custom Group / Private Kashmir Trip">
                      Custom Group / Private Kashmir Trip
                    </option>
                  </select>
                </div>

                {/* Interactive Seats Stepper */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700">
                    Number of Seats *
                  </span>
                  <div className="mt-2 flex items-center justify-between rounded-xl border border-ivory-300 bg-ivory-50/50 px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setTravellers((prev) => Math.max(1, prev - 1))}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ivory-300 bg-white text-charcoal-800 transition hover:border-forest-800"
                      aria-label="Decrease seats"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-serif text-xl font-semibold text-charcoal-900">
                      {travellers} {travellers === 1 ? 'Seat' : 'Seats'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTravellers((prev) => Math.min(50, prev + 1))}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ivory-300 bg-white text-charcoal-800 transition hover:border-forest-800"
                      aria-label="Increase seats"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  {errors.travellers && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.travellers}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="planner-room"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700"
                  >
                    Room &amp; Train Preference
                  </label>
                  <select
                    id="planner-room"
                    value={stayOption}
                    onChange={(e) => setStayOption(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-ivory-300 bg-ivory-50/50 px-4 py-3 text-sm text-charcoal-900 outline-none transition focus:border-forest-800 focus:bg-white focus:ring-2 focus:ring-forest-800/15"
                  >
                    {STAY_COACH_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700">
                  Travelling With
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {TRAVEL_TYPES.map((type) => {
                    const active = travelType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setTravelType(type)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                          active
                            ? 'border-forest-900 bg-forest-900 text-ivory-50'
                            : 'border-ivory-300 bg-white text-charcoal-700 hover:border-forest-700'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="planner-notes"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-700"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="planner-notes"
                  rows={2}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Any special request, boarding station, or seating preference..."
                  className="mt-2 w-full rounded-xl border border-ivory-300 bg-ivory-50/50 px-4 py-3 text-sm text-charcoal-900 outline-none transition focus:border-forest-800 focus:bg-white focus:ring-2 focus:ring-forest-800/15"
                />
              </div>

              {/* Instant Transparent Seat & Advance Summary */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ivory-200 bg-ivory-50 px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-700">
                    Booking Advance ({travellers} {travellers === 1 ? 'Seat' : 'Seats'})
                  </p>
                  <p className="mt-0.5 font-serif text-2xl font-semibold text-charcoal-900">
                    ₹{advanceTotal.toLocaleString('en-IN')}/-
                  </p>
                </div>
                {fullPackageTotal !== null && (
                  <div className="text-left sm:text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal-700">
                      Total Package ({travellers} {travellers === 1 ? 'Seat' : 'Seats'})
                    </p>
                    <p className="mt-0.5 font-serif text-2xl font-medium text-forest-900">
                      ₹{fullPackageTotal.toLocaleString('en-IN')}/-
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest-900 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-50 shadow-lg transition hover:bg-forest-800 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-gold-300" />
                  <span>Book via WhatsApp</span>
                </button>
              </div>

              {submittedMessage && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-forest-600/30 bg-forest-50 p-4 text-xs leading-relaxed text-forest-900">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <div>
                    <p className="font-semibold">Opening WhatsApp booking chat...</p>
                    <p className="mt-1">
                      If WhatsApp did not open,{' '}
                      <a
                        href={buildWhatsAppUrl(submittedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline"
                      >
                        click here to continue
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
