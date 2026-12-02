/**
 * CENTRALIZED BRAND, MEDIA & BUSINESS CONFIGURATION
 * Real tour packages, contacts, and highlights for Unique Tour & Travels (@unique_tour.travels)
 */

export interface DestinationItem {
  id: string;
  name: string;
  tagline: string;
  altitude: string;
  bestSeason: string;
  driveFromSrinagar: string;
  shortDescription: string;
  editorialOverview: string;
  highlights: string[];
  image: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'compass' | 'sparkles' | 'home' | 'shield' | 'headphones';
}

export interface NextTripItem {
  id: string;
  badge: string;
  title: string;
  tripDates: string;
  duration: string;
  route: string;
  fullPrice: string;
  advanceBooking: string;
  specialHighlights: string[];
  inclusions: string[];
  attractions: string[];
  image: string;
}

export interface WhatAViewItem {
  id: string;
  kind: 'photo' | 'video';
  title: string;
  location: string;
  image: string;
  shortcode?: string;
  reelUrl?: string;
  videoUrl?: string;
  aspect: 'tall' | 'wide' | 'standard';
}

export interface ReviewReelItem {
  id: string;
  shortcode: string;
  reelUrl: string;
  embedUrl: string;
  title: string;
  videoUrl?: string;
  posterUrl?: string;
}

export interface TrustHighlightItem {
  id: string;
  title: string;
  metric: string;
  summary: string;
  reelUrl?: string;
}

export interface WrittenReviewItem {
  id: string;
  guestLabel: string;
  tripLabel: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '919898944643';

export const siteConfig = {
  business: {
    name: 'Unique Tour & Travels',
    tagline: 'Explore More – Worry Less',
    region: 'Surat, Gujarat • Kashmir Tours',
    instagramHandle: '@unique_tour.travels',
    instagramUrl: 'https://www.instagram.com/unique_tour.travels/',
    instagramReelsUrl: 'https://www.instagram.com/unique_tour.travels/reels/',
    whatsappNumber: WHATSAPP_NUMBER,
    contacts: [
      { name: 'Museb Intwala', phone: '+91 98989 44643', whatsappDigits: '919898944643' },
      { name: 'Akram Intwala', phone: '+91 81282 99936', whatsappDigits: '918128299936' },
    ],
    address:
      '2/3020, Intwala Manzil, Near Tapal Band Office, Sindhiwad, Sagrampura, Surat 395002',
    hours: 'Daily • 9:00 AM – 9:00 PM IST',
  },

  hero: {
    eyebrow: 'UNIQUE TOUR & TRAVELS  •  EXPLORE MORE – WORRY LESS',
    headlineLine1: "Kashmir isn't just a destination.",
    headlineLine2: "It's a feeling.",
    subtitle:
      'Discover the valleys, lakes and mountains of Kashmir with journeys designed around you.',
    primaryCta: 'Explore Kashmir',
    secondaryCta: 'Our Next Trips',
    imageUrl: '/images/real/dallake-houseboat.jpg',
    videoUrl: '',
  },

  destinations: [
    {
      id: 'srinagar',
      name: 'Srinagar',
      tagline: 'Dal Lake, Houseboats & Mughal Gardens',
      altitude: '1,585 m',
      bestSeason: 'Year-round',
      driveFromSrinagar: 'Arrival Hub',
      shortDescription:
        'Shikara rides across Dal Lake, overnight heritage houseboats, Shalimar Bagh, Nishat Bagh, Chashme Shahi, Pari Mahal, Jama Masjid & Hazratbal.',
      editorialOverview:
        'Srinagar anchors every Kashmir tour—combining serene Dal Lake Shikara rides and cedarwood houseboats with historic Mughal gardens and sacred heritage landmarks.',
      highlights: [
        'Dal Lake Shikara Ride & Houseboat Night Stay',
        'Shalimar Garden, Nishat Garden & Chashme Shahi Garden',
        'Pari Mahal, Jama Masjid & Hazratbal',
      ],
      image: '/images/dest-srinagar.jpg',
    },
    {
      id: 'gulmarg',
      name: 'Gulmarg',
      tagline: 'Snow Peaks & Gondola Ride',
      altitude: '2,650 m',
      bestSeason: 'Dec – Mar (Snow) • May – Sep',
      driveFromSrinagar: '~1.5 – 2 hrs',
      shortDescription:
        'Ascend by Gondola 1st Phase over snow-draped pine forests into Kashmir’s most celebrated winter wonderland.',
      editorialOverview:
        'Gulmarg pairs crisp Himalayan snowfields and towering deodar pines with iconic cable car views over the Pir Panjal range.',
      highlights: [
        'Gondola Ride (1st Phase)',
        'Snow viewpoints & alpine meadows',
        'Guided group sightseeing',
      ],
      image: '/images/dest-gulmarg.jpg',
    },
    {
      id: 'pahalgam',
      name: 'Pahalgam',
      tagline: 'Lidder River & Pine Valleys',
      altitude: '2,130 m',
      bestSeason: 'Mar – Nov (Winter Snow Dec–Feb)',
      driveFromSrinagar: '~2.5 hrs',
      shortDescription:
        'Scenic Lidder Valley trails and union-cab excursions through Betaab and Aru’s pine-rimmed meadows.',
      editorialOverview:
        'Known for crystal-clear mountain rivers and lush valley roads, Pahalgam is a favourite for families, couples, and group travellers.',
      highlights: [
        'Pahalgam sightseeing (union cab included in tour plan)',
        'Lidder River & pine valley vistas',
        'Betaab & Aru valley scenery',
      ],
      image: '/images/dest-pahalgam.jpg',
    },
    {
      id: 'sonamarg',
      name: 'Sonamarg',
      tagline: 'Meadow of Gold & Glaciers',
      altitude: '2,730 m',
      bestSeason: 'Apr – Oct (Snow Views Dec–Feb)',
      driveFromSrinagar: '~2.5 hrs',
      shortDescription:
        'Dramatic alpine glaciers, snow-lined cliffs, and emerald glacial streams along the Sindh valley.',
      editorialOverview:
        'Sonamarg offers breathtaking close-up views of Himalayan peaks and snow points straight from the valley floor.',
      highlights: [
        'Snow-clad mountain & glacier vistas',
        'Sindh River scenic valley drive',
        'Unforgettable group photo stops',
      ],
      image: '/images/dest-sonamarg.jpg',
    },
    {
      id: 'doodhpathri',
      name: 'Doodhpathri',
      tagline: 'Valley of Milk & Pine Meadows',
      altitude: '2,730 m',
      bestSeason: 'Apr – Oct',
      driveFromSrinagar: '~1.5 – 2 hrs',
      shortDescription:
        'Quiet emerald pastures, foaming mountain streams, and untouched fir forests away from crowded trails.',
      editorialOverview:
        'Included in Unique Tour & Travels’ Kashmir itineraries, Doodhpathri brings peaceful alpine scenery and fresh mountain air.',
      highlights: [
        'Lush rolling meadows & mountain streams',
        'Peaceful group excursion',
        'Panoramic valley viewpoints',
      ],
      image: '/images/dest-doodhpathri.jpg',
    },
    {
      id: 'gurez',
      name: 'Gurez Valley',
      tagline: 'Habba Khatoon & Hidden Kashmir',
      altitude: '2,400 m',
      bestSeason: 'May – Oct',
      driveFromSrinagar: 'Custom Extension',
      shortDescription:
        'Available on request for custom itineraries—remote mountain horizons above the Kishanganga river.',
      editorialOverview:
        'For travellers seeking Kashmir beyond the classic circuit, Gurez Valley offers raw alpine beauty and starry skies.',
      highlights: [
        'Habba Khatoon peak views',
        'Kishanganga river valley',
        'Available for custom group tours',
      ],
      image: '/images/dest-gurez.jpg',
    },
  ] as DestinationItem[],

  whyTravelWithUs: [
    {
      id: 'trusted',
      title: 'Safe & Trusted Partner',
      description:
        'Organized directly by Museb Intwala & Akram Intwala from Surat with transparent group coordination.',
      iconName: 'shield',
    },
    {
      id: 'comfortable',
      title: 'Comfortable Journey',
      description:
        'End-to-end Surat-to-Surat train travel, hotel stays, and well-paced local sightseeing.',
      iconName: 'compass',
    },
    {
      id: 'meals',
      title: 'All Meals Included',
      description:
        'Fresh Breakfast, Lunch & Dinner included daily so families and groups travel worry-free.',
      iconName: 'home',
    },
    {
      id: 'service',
      title: 'Best-in-Class Service',
      description:
        'Quality hotels, dedicated group assistance, plus Couple Room and AC Train upgrades on request.',
      iconName: 'sparkles',
    },
    {
      id: 'support',
      title: 'Direct WhatsApp Support',
      description:
        'Reach our team directly on call or WhatsApp before departure and throughout your Kashmir trip.',
      iconName: 'headphones',
    },
  ] as WhyUsItem[],

  nextTrips: [
    {
      id: 'kashmir-dec-2026',
      badge: 'Winter Batch • Limited Seats',
      title: 'Kashmir Tour 2026',
      tripDates: '13 Dec 2026 to 23 Dec 2026',
      duration: '11 Days • Surat to Surat',
      route: 'Surat → Kashmir Valley → Surat (Train)',
      fullPrice: '₹20,999/-',
      advanceBooking: '₹5,000/-',
      specialHighlights: [
        'Scenic Snow Peaks & Valleys',
        'Breakfast, Lunch & Dinner Included',
        'Best Hotels (4-Person Sharing Rooms)',
        'Couple Room & AC Train Available (Extra Charges)',
      ],
      inclusions: [
        'Surat to Surat by Train (Non-AC Sleeper Coach)',
        'Breakfast, Lunch & Dinner',
        'Best Hotels (4-Person Sharing Rooms)',
        'Best-in-Class Service & Group Coordination',
        'Couple Room Available (Extra Charges)',
        'AC Train Ticket Available (Extra Charges)',
      ],
      attractions: [
        'Gulmarg',
        'Sonmarg',
        'Pahalgam',
        'Doodhpathri',
        'Shalimar Garden',
        'Nishat Garden',
        'Chashme Shahi Garden',
        'Pari Mahal',
        'Jama Masjid',
        'Hazratbal',
      ],
      image: '/images/real/gulmarg-winter.jpg',
    },
    {
      id: 'kashmir-jan-2027',
      badge: 'Snow & Houseboat Special • Limited Seats',
      title: 'Kashmir Tour 2027',
      tripDates: '24 Jan 2027 to 03 Feb 2027',
      duration: '11 Days • Surat to Surat',
      route: 'Surat → Kashmir Valley → Surat (Train)',
      fullPrice: '₹22,500/-',
      advanceBooking: '₹5,000/-',
      specialHighlights: [
        'Gondola Ride (1st Phase) Included',
        'Shikara Ride on Dal Lake Included',
        'Houseboat Night Stay Included',
        'Pahalgam Union Cab + All Meals Included',
      ],
      inclusions: [
        'Surat to Surat by Train (Non-AC Sleeper Coach)',
        'Gondola Ride (1st Phase), Shikara Ride & Houseboat Night Stay',
        'Breakfast, Lunch & Dinner',
        'Best Hotels (4-Person Sharing Rooms)',
        'Couple Room Available (Extra Charges)',
        'AC Train Ticket Available (Extra Charges)',
      ],
      attractions: [
        'Gulmarg',
        'Sonmarg',
        'Pahalgam (Union Cab)',
        'Doodhpathri',
        'Shalimar Garden',
        'Nishat Garden',
        'Chashme Shahi Garden',
        'Pari Mahal',
        'Jama Masjid',
        'Hazratbal',
      ],
      image: '/images/real/sonamarg-real.jpg',
    },
  ] as NextTripItem[],

  whatAView: [
    {
      id: 'view-snow-ridge',
      kind: 'video',
      title: 'High-Altitude Himalayan Panorama',
      location: 'Kashmir Snow Ridges',
      image: '/media/whataview/DY7CIjwsYwx.jpg',
      videoUrl: '/media/whataview/DY7CIjwsYwx.mp4',
      aspect: 'tall',
    },
    {
      id: 'view-winter-snow-walk',
      kind: 'video',
      title: 'Winter Snow Expedition',
      location: 'Winter Season • Kashmir',
      image: '/media/whataview/DaQPXMYM1kc.jpg',
      videoUrl: '/media/whataview/DaQPXMYM1kc.mp4',
      aspect: 'standard',
    },
    {
      id: 'view-shikara-lake',
      kind: 'video',
      title: 'Shikara Glide Toward Houseboats',
      location: 'Dal Lake, Srinagar',
      image: '/media/whataview/DaFwunXsQcD.jpg',
      videoUrl: '/media/whataview/vid3.mp4',
      aspect: 'tall',
    },
    {
      id: 'view-gondola-phase2',
      kind: 'photo',
      title: 'Gondola Ascent to Apharwat',
      location: 'Gulmarg Gondola Phase 2',
      image: '/images/real/gondola-phase2.jpg',
      aspect: 'standard',
    },
    {
      id: 'view-pahalgam-lidder',
      kind: 'photo',
      title: 'Lidder River at Betaab Valley',
      location: 'Pahalgam',
      image: '/images/real/pahalgam-betaab.jpg',
      aspect: 'standard',
    },
    {
      id: 'view-dallake-golden',
      kind: 'photo',
      title: 'Shikara & Lotus Gardens',
      location: 'Dal Lake, Srinagar',
      image: '/images/real/dallake-shikara.jpg',
      aspect: 'standard',
    },
    {
      id: 'view-doodhpathri',
      kind: 'photo',
      title: 'Glacial River Stream & Pines',
      location: 'Doodhpathri',
      image: '/images/real/doodhpathri-stream.jpg',
      aspect: 'standard',
    },
    {
      id: 'view-winter-gulmarg',
      kind: 'photo',
      title: 'Winter Snowfall & Pine Ridges',
      location: 'Winter Season • Gulmarg',
      image: '/images/real/gulmarg-winter.jpg',
      aspect: 'standard',
    },
    {
      id: 'view-sonamarg-real',
      kind: 'photo',
      title: 'Snow Slopes & Alpine Cliffs',
      location: 'Sonamarg',
      image: '/images/real/sonamarg-real.jpg',
      aspect: 'standard',
    },
    {
      id: 'view-meadow-peaks',
      kind: 'photo',
      title: 'Green Meadows & Jagged Snow Peaks',
      location: 'Sonamarg / Thajiwas View',
      image: '/media/whataview/DaF2riQDG_I.jpg',
      aspect: 'wide',
    },
    {
      id: 'view-apharwat-slopes',
      kind: 'photo',
      title: 'Slopes of Mount Apharwat',
      location: 'Gulmarg Winter',
      image: '/images/real/apharwat-snow.jpg',
      aspect: 'standard',
    },
    {
      id: 'view-heritage-shrine',
      kind: 'photo',
      title: 'Hilltop Heritage & Pine Horizons',
      location: 'Kashmir Valley',
      image: '/media/whataview/DaDBp5tEzes.jpg',
      aspect: 'standard',
    },
  ] as WhatAViewItem[],

  reviewReels: [
    {
      id: 'rev-1',
      shortcode: 'DgIb24SI8_W',
      reelUrl: 'https://www.instagram.com/reel/DgIb24SI8_W/',
      embedUrl: 'https://www.instagram.com/reel/DgIb24SI8_W/embed/',
      title: 'Kashmir Group Trip (44 Members)',
    },
    {
      id: 'rev-2',
      shortcode: 'DaBFhnQsMLo',
      reelUrl: 'https://www.instagram.com/reel/DaBFhnQsMLo/',
      embedUrl: 'https://www.instagram.com/reel/DaBFhnQsMLo/embed/',
      title: 'Gulmarg, Sonamarg & Pahalgam',
    },
    {
      id: 'rev-3',
      shortcode: 'DcsoeFSNpIH',
      reelUrl: 'https://www.instagram.com/reel/DcsoeFSNpIH/',
      embedUrl: 'https://www.instagram.com/reel/DcsoeFSNpIH/embed/',
      title: 'Kashmir Calling — Featured Reel',
    },
  ] as ReviewReelItem[],

  /**
   * Verified highlights directly observed from @unique_tour.travels public Instagram reels & flyers
   */
  trustHighlights: [
    {
      id: 'th-1',
      metric: '44 Members',
      title: 'Nov 2026 Group Departure Completed',
      summary:
        '44 travellers explored Kashmir together on Unique Tour & Travels’ November 2026 group batch with meals, stays, and sightseeing.',
      reelUrl: 'https://www.instagram.com/reel/DgIb24SI8_W/',
    },
    {
      id: 'th-2',
      metric: '648K+ Views',
      title: 'Surat’s Most Watched Kashmir Reel',
      summary:
        'Over 6.4 lakh views & 40,000+ likes on @unique_tour.travels’ featured Surat-to-Kashmir package showcase.',
      reelUrl: 'https://www.instagram.com/reel/DcsoeFSNpIH/',
    },
    {
      id: 'th-3',
      metric: 'All-Inclusive',
      title: 'Train, Hotels & 3 Daily Meals',
      summary:
        'Surat-to-Surat train travel, Breakfast, Lunch & Dinner, plus optional Couple Room & AC Train upgrades.',
    },
    {
      id: 'th-4',
      metric: 'Direct Support',
      title: 'Surat Office & Personal Organizers',
      summary:
        'Visit Intwala Manzil, Sagrampura, Surat or talk directly with Museb Intwala & Akram Intwala before booking.',
    },
  ] as TrustHighlightItem[],

  /**
   * Written customer review slots (hidden until real verified customer quotes have isPlaceholder: false).
   */
  writtenReviews: [
    {
      id: 'wr-1',
      guestLabel: 'Verified Guest Review Slot #1',
      tripLabel: 'Kashmir Group Trip – Nov 2026 (44 Members)',
      quote: '',
      isPlaceholder: true,
    },
  ] as WrittenReviewItem[],

  faqs: [
    {
      id: 'faq-1',
      question: 'What is included in the ₹20,999/- & ₹22,500/- Kashmir Tour?',
      answer:
        'Both 11-day Surat-to-Surat tours include Non-AC Sleeper train travel, Breakfast, Lunch & Dinner, hotel stays (4-person sharing), and sightseeing across Gulmarg, Sonamarg, Pahalgam, Doodhpathri, and Srinagar’s Mughal Gardens & heritage sites. The Jan 2027 ₹22,500/- tour also includes Gondola Ride (1st Phase), Shikara Ride, Houseboat Night Stay, and Pahalgam union cab.',
    },
    {
      id: 'faq-2',
      question: 'Are Couple Rooms or AC Train upgrades available?',
      answer:
        'Yes! Both Couple Rooms and AC Train tickets are available at extra charges. You can select your preference directly in the booking form above.',
    },
    {
      id: 'faq-3',
      question: 'How much is the advance booking amount?',
      answer:
        'You can reserve your seat with an advance booking amount of ₹5,000/- per person. Limited seats are available for each departure date.',
    },
    {
      id: 'faq-4',
      question: 'Can families book together?',
      answer:
        'Yes! Families, couples, and friend groups regularly travel in our guided batches with all meals, hotel stays, and sightseeing arranged end-to-end.',
    },
    {
      id: 'faq-5',
      question: 'Can you also organize custom Kashmir itineraries?',
      answer:
        'Yes, besides our scheduled Surat-to-Surat group departures, we can customize dates and stays on request—just message Museb or Akram on WhatsApp.',
    },
    {
      id: 'faq-6',
      question: 'How do I book through WhatsApp?',
      answer:
        'Fill out the booking form right under "Our Next Trips" or click any "Book on WhatsApp" button. Your details open directly in WhatsApp with Unique Tour & Travels.',
    },
  ] as FaqItem[],

  finalCta: {
    headline: 'Kashmir is calling. Are you ready?',
    subtext:
      'Limited seats available for Dec 2026 & Jan 2027 batches—reserve with ₹5,000/- advance.',
    ctaLabel: 'Book Your Seat Now',
    imageUrl: '/images/real/final-cta-real.jpg',
  },
};

export function buildWhatsAppUrl(message: string, phoneDigits = siteConfig.business.whatsappNumber): string {
  const digits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
