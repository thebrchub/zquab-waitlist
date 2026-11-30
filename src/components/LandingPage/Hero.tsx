import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Hero() {
  const { user } = useAuth();

  const hasJoinedWaitlist = Boolean(
    user &&
      (user.on_waitlist ||
        user.waitlist_joined ||
        user.is_creator ||
        (user.approval_status && user.approval_status !== 'none')),
  );

  const ctaTo = !user
    ? '/login?next=%2Fjoin'
    : !user.username
      ? '/onboarding?next=/join'
      : '/join';

  return (
    <section className="relative w-full bg-[var(--background)] text-[var(--text-main)] font-sans overflow-hidden min-h-screen -mt-16 sm:-mt-20 pt-16 sm:pt-20 transition-colors duration-300">
      {/* Brand Volumetric Lighting */}
      <div className="absolute top-1/4 -left-[25%] w-[60%] md:w-[40%] aspect-square bg-[#2878F0]/20 rounded-full blur-[150px] md:blur-[200px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 -right-[25%] w-[60%] md:w-[40%] aspect-square bg-[#F46B2C]/15 rounded-full blur-[150px] md:blur-[200px] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] md:w-[50%] aspect-square bg-[#1a2b46]/25 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Pre-launch status pill */}
      <div className="relative z-30 flex items-center justify-center px-6 sm:px-10 lg:px-16 pt-8 sm:pt-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#2878F0]/30 bg-[var(--card)] px-4 py-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.14em] text-[#91BBFF] uppercase shadow-[4px_4px_10px_rgba(0,0,0,0.4),-2px_-2px_6px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.08)]">
          <span>Pre-Launch Early Access</span>
        </div>
      </div>

      {/* Headline, sitting above the art */}
      <div className="relative z-20 text-center px-6 pt-5 sm:pt-6">
        <p className="font-mono text-[9px] sm:text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase mb-3">
          Not a feed. Not a match. A room full of people.
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-7xl font-black tracking-[-0.03em] leading-[1.02] text-[var(--text-main)]">
          Your next favorite person<br className="hidden sm:block" /> is waiting on launch.
        </h2>
      </div>

      {/* Character art */}
      <div className="relative z-10 flex justify-center items-end h-full pt-10">
        <img
          src="/hero.png"
          alt="zQuab crew hanging out"
          className="w-full max-w-3xl h-auto object-contain select-none pointer-events-none relative z-10"
          draggable="false"
        />
      </div>

      {/* CTA — Claymorphism Style */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-10 sm:bottom-[24%] z-30 transition-all">
        <Link
          to={ctaTo}
          className="inline-flex items-center gap-2 whitespace-nowrap px-5 py-3 text-sm sm:px-8 sm:py-4 sm:text-base rounded-3xl font-bold text-white bg-[#F46B2C] border border-[#ff9a6d]/30 transition-all duration-200 active:scale-95 hover:-translate-y-0.5 hover:bg-[#ff793f] shadow-[8px_8px_16px_rgba(0,0,0,0.5),-4px_-4px_12px_rgba(255,255,255,0.05),inset_4px_4px_8px_rgba(255,255,255,0.25),inset_-4px_-4px_8px_rgba(0,0,0,0.3)]"
        >
          <span>{hasJoinedWaitlist ? "You're on the List" : 'Join Waitlist'}</span>
          <span aria-hidden="true" className="text-base sm:text-lg leading-none">
            {hasJoinedWaitlist ? '✓' : '→'}
          </span>
        </Link>
      </div>

      {/* Wordmark */}
      <h1
        className="absolute left-1/2 -translate-x-1/2 bottom-36 sm:bottom-[4%] z-20 select-none font-black tracking-[-0.05em] leading-[0.75] text-[5rem] sm:text-[9rem] lg:text-[12rem] whitespace-nowrap transition-all"
        style={{
          color: 'var(--text-main)',
          filter:
            'drop-shadow(0 0 2px var(--background)) drop-shadow(0 0 14px var(--background)) drop-shadow(0 6px 20px var(--background))',
        }}
      >
        zQuab
      </h1>
    </section>
  );
}