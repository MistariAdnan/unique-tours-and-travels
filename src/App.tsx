import { useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TripPlannerSection } from './components/TripPlannerSection';

export function App() {
  const [selectedTripId, setSelectedTripId] = useState<string>('kashmir-dec-2026');

  return (
    <div className="min-h-screen bg-ivory-50 text-charcoal-900">
      <SnowfallOverlay />
      <Navbar />
      <main>
        <HeroSection />
        <GallerySection />
        <PackagesSection onSelectTrip={setSelectedTripId} />
        <TripPlannerSection selectedTripId={selectedTripId} />
        <FaqSection />
        <TestimonialsSection />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}

export default App;
