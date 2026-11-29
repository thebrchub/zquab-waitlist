import { useEffect } from 'react';
import Lenis from 'lenis';

import Hero from '../components/LandingPage/Hero.tsx';
import MarqueeDivider from '../components/LandingPage/MarqueeDivider.tsx';
import EcosystemShowcase from '../components/LandingPage/EcosystemShowcase.tsx';
import PrelaunchFAQ from '../components/PrelaunchFAQ.tsx';

import SEO from '../components/ui/SEO.tsx';

export default function Home() {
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

    let rafId: number;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="flex w-full flex-col bg-[var(--background)] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="zQuab — Early Access Waitlist | Live Rooms, Creators & Spontaneous Chat"
        description="Reserve your @username and join the pre-launch waitlist for zQuab—built for live presence rooms, creator stages, inner circles, and spontaneous 1-on-1 conversations."
        path="/"
      />

      <div className="pt-24 sm:pt-28 lg:pt-32">
        <Hero />
      </div>
      <MarqueeDivider />
      <EcosystemShowcase />
      <PrelaunchFAQ />
    </div>
  );
}