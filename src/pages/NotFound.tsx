import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, Home } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/ui/SEO';

const clayShadow =
  'shadow-[8px_8px_18px_rgba(0,0,0,0.42),-4px_-4px_12px_rgba(255,255,255,0.025),inset_1px_1px_2px_rgba(255,255,255,0.045)]';

export default function NotFound() {
  const navigate = useNavigate();
  const compassRef = useRef<HTMLDivElement>(null);
  const currentAngleRef = useRef(0);

  const rawRotate = useMotionValue(0);
  const smoothRotate = useSpring(rawRotate, {
    stiffness: 140,
    damping: 18,
    mass: 0.6,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!compassRef.current) return;
      const rect = compassRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const targetAngle =
        Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI) + 45;

      const prev = currentAngleRef.current;
      const delta = ((targetAngle - prev + 540) % 360) - 180;
      const next = prev + delta;

      currentAngleRef.current = next;
      rawRotate.set(next);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [rawRotate]);

  return (
    <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="Page Not Found | zQuab"
        description="Looks like this page doesn't exist. Head back to zQuab and discover something new."
        path="/404"
      />

      {/* BACKGROUND ATMOSPHERE */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-[30rem] right-[-12rem] h-[48rem] w-[48rem] rounded-full bg-[#2878F0]/[0.13] blur-[160px]" />
        <div className="absolute -top-[20rem] left-[-20rem] h-[38rem] w-[38rem] rounded-full bg-[#F46B2C]/[0.07] blur-[160px]" />
        <div className="absolute bottom-[-15rem] right-[10%] h-[28rem] w-[28rem] rounded-full bg-[#2878F0]/[0.055] blur-[140px]" />

        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#ffffff_0.65px,transparent_0.65px)] [background-size:30px_30px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col px-5 pb-4 pt-20 sm:px-8 sm:pt-24 lg:px-12 lg:pt-24">
        <section className="flex flex-1 flex-col items-center justify-center py-4 text-center">
          {/* CLAYMORPHIC 404 CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="relative w-full max-w-[580px]"
          >
            {/* Ambient card glow */}
            <div className="pointer-events-none absolute -inset-5 rounded-[2.8rem] bg-gradient-to-br from-[#2878F0]/[0.12] via-transparent to-[#F46B2C]/[0.11] blur-2xl" />

            <div
              className={`relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] px-6 py-8 sm:px-10 sm:py-10 ${clayShadow}`}
            >
              {/* Top gradient accent */}
              {/* Top gradient accent */}
<div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(40,120,240,0.7)_35%,rgba(244,107,44,0.7)_65%,transparent)]" />

              {/* 404 Display — Cursor-Tracking Compass Dial */}
              <div className="relative mx-auto flex select-none items-center justify-center gap-2 sm:gap-3.5">
                <span className="bg-gradient-to-b from-white/25 to-white/[0.04] bg-clip-text text-[clamp(4.5rem,12vw,7.25rem)] font-semibold leading-none tracking-[-0.06em] text-transparent">
                  4
                </span>

                <motion.div
                  ref={compassRef}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border border-white/[0.08] bg-[#0e0f12] shadow-[inset_6px_6px_14px_rgba(0,0,0,0.65),inset_-4px_-4px_10px_rgba(255,255,255,0.03),0_10px_25px_rgba(0,0,0,0.4)] sm:h-24 sm:w-24"
                >
                  <div className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-br from-[#2878F0]/15 via-transparent to-[#F46B2C]/20 blur-md" />

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#F46B2C]/30 bg-[#181515] text-[#ff9b6d] shadow-[5px_5px_12px_rgba(0,0,0,0.5),-2px_-2px_6px_rgba(255,255,255,0.04),inset_1px_1px_3px_rgba(255,255,255,0.08)] sm:h-16 sm:w-16">
                    <motion.div
                      style={{ rotate: smoothRotate }}
                      className="flex items-center justify-center will-change-transform"
                    >
                      <Compass
                        className="h-7 w-7 sm:h-8 sm:w-8"
                        strokeWidth={1.6}
                      />
                    </motion.div>
                  </div>
                </motion.div>

                <span className="bg-gradient-to-b from-white/25 to-white/[0.04] bg-clip-text text-[clamp(4.5rem,12vw,7.25rem)] font-semibold leading-none tracking-[-0.06em] text-transparent">
                  4
                </span>
              </div>

              {/* Copy */}
              <h1 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
                Looks like you took a{' '}
                <span className="relative inline-block text-[#F46B2C]">
                  wrong turn.
                  <span className="absolute -bottom-1 left-0 h-[3px] w-[65%] rounded-full bg-[#F46B2C]/50" />
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/50 sm:text-[15px]">
                This page doesn&apos;t exist or may have moved. Head back to
                zQuab and pick up where you left off.
              </p>

              {/* Actions */}
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#ff9a6d]/30 bg-[#F46B2C] px-6 py-3.5 text-sm font-semibold text-white shadow-[6px_7px_13px_rgba(0,0,0,0.35),-2px_-2px_7px_rgba(255,255,255,0.035),inset_2px_2px_4px_rgba(255,255,255,0.22),inset_-2px_-2px_4px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] hover:shadow-[8px_9px_16px_rgba(0,0,0,0.35),inset_2px_2px_4px_rgba(255,255,255,0.25)] active:translate-y-0 active:scale-[0.99] sm:w-auto"
                >
                  <Home size={16} />
                  Back to home
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[#090a0c] px-6 py-3.5 text-sm font-semibold text-white/70 shadow-[inset_3px_3px_7px_rgba(0,0,0,0.45),inset_-2px_-2px_5px_rgba(255,255,255,0.02)] transition-all duration-200 hover:border-white/20 hover:text-white active:scale-[0.99] sm:w-auto"
                >
                  <ArrowLeft size={16} />
                  Go back
                </button>
              </div>
            </div>

            {/* Card depth shadow */}
            <div className="pointer-events-none absolute -bottom-2 left-10 right-10 -z-10 h-8 rounded-full bg-black/50 blur-xl" />
          </motion.div>
        </section>

        
      </div>
    </main>
  );
}