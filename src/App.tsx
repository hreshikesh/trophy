import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSequence } from './components/HeroSequence';
import { SpeedometerSection } from './components/SpeedometerSection';
import { AboutSection } from './components/AboutSection';
import { EventHighlights } from './components/EventHighlights';
import { VehicleShowcase } from './components/VehicleShowcase';
import { LineupSection } from './components/LineupSection';
import { ScheduleSection } from './components/ScheduleSection';
import { GallerySection } from './components/GallerySection';
import { TicketsSection } from './components/TicketsSection';
import { SponsorsSection } from './components/SponsorsSection';
import { VenueSection } from './components/VenueSection';
import { NewsletterSection } from './components/NewsletterSection';
import { FooterSection } from './components/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [loadedImages, setLoadedImages] = useState<HTMLImageElement[] | null>(null);

  // Initialize Lenis Smooth Scroll & GSAP ScrollTrigger integration
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const gsapTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(gsapTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(gsapTicker);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white selection:bg-[#E30613] selection:text-white">
      {/* Show Preloader until images are loaded */}
      {!loadedImages ? (
        <Preloader onComplete={(images) => setLoadedImages(images)} />
      ) : (
        <>
          {/* Navigation Bar */}
          <Navbar />

          {/* Main FOSS Festival Sections */}
          <main>
            {/* Section 2: Hero Sequence (240 Frame Scrubbing Canvas 500vh) */}
            <HeroSequence images={loadedImages} />

            {/* Section 3: Interactive Speedometer Gauge (200vh Scroll Acceleration) */}
            <SpeedometerSection />

            {/* Section 4: About FOSS & Stats */}
            <AboutSection />

            {/* Section 5: Event Highlights (Horizontal Scroll Cards) */}
            <EventHighlights />

            {/* Section 6: Featured Vehicles (Interactive Garage & Specs) */}
            <VehicleShowcase />

            {/* Section 7: Sound Architects Lineup & Equalizer */}
            <LineupSection />

            {/* Section 8: 3-Day Schedule & Timeline */}
            <ScheduleSection />

            {/* Section 9: Gallery & Lightbox */}
            <GallerySection />

            {/* Section 10: Tickets & Countdown */}
            <TicketsSection />

            {/* Section 11: Sponsors Infinite Marquee */}
            <SponsorsSection />

            {/* Section 12: Venue & Location */}
            <VenueSection />

            {/* Section 13: Newsletter */}
            <NewsletterSection />
          </main>

          {/* Section 14: Footer */}
          <FooterSection />
        </>
      )}
    </div>
  );
}

export default App;
