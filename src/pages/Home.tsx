import { useEffect } from 'react';
import Lenis from 'lenis';

import Hero from '../components/LandingPage/Hero.tsx';
import MarqueeDivider from '../components/LandingPage/MarqueeDivider.tsx';
import EcosystemShowcase from '../components/LandingPage/EcosystemShowcase.tsx';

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
    <div className="flex flex-col w-full bg-[#050608] text-white selection:bg-indigo-500/30">
      <SEO
        title="zQuab | Watch, Connect & Meet Strangers"
        description="Join live creator rooms or meet someone new instantly. Your social ecosystem."
        path="/"
      />

      <div className="pt-24 sm:pt-28 lg:pt-32">
  <Hero />
</div>
      <MarqueeDivider />
      <EcosystemShowcase />
    </div>
  );
}