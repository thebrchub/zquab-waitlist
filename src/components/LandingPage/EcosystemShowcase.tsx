import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import {
  Mic,
  Radio,
  Shuffle,
  Users,
  type LucideIcon,
} from 'lucide-react';
import EcosystemAnimation from '../showcase_animation/EcosystemAnimation';

interface EcosystemSection {
  id: number;
  tag: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}

const SECTIONS: EcosystemSection[] = [
  {
    id: 1,
    tag: 'Live Presence',
    title: 'Be where the energy is.',
    description:
      'Step into unfiltered rooms as moments unfold. React in real time, feel the pulse of the crowd, and catch what happens next.',
    Icon: Radio,
  },
  {
    id: 4,
    tag: 'Creator Stage',
    title: 'A stage built for voices that lead.',
    description:
      'Command the room on your own terms—spotlight your best moments, read the vibe instantly, and turn passing attention into lasting momentum.',
    Icon: Mic,
  },
  {
    id: 5,
    tag: 'Inner Circles',
    title: 'Small rooms. Deeper gravity.',
    description:
      'Move beyond noisy feeds into tighter spaces where creators and their core crew actually connect.',
    Icon: Users,
  },
  {
    id: 3,
    tag: 'Serendipity',
    title: 'One tap into the unknown.',
    description:
      'No profiles to curate, no endless scrolling—just an instant, private spark with someone new across the world.',
    Icon: Shuffle,
  },
];

interface SpotlightStyle extends CSSProperties {
  '--x'?: string;
  '--y'?: string;
}

const CLAY_CARD_SHADOW =
  'shadow-[10px_10px_24px_rgba(0,0,0,0.45),-4px_-4px_12px_rgba(255,255,255,0.025),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-2px_-2px_5px_rgba(0,0,0,0.35)]';

const CLAY_INSET_WELL =
  'shadow-[inset_4px_4px_10px_rgba(0,0,0,0.55),inset_-2px_-2px_6px_rgba(255,255,255,0.03)]';

function SpotlightCard({
  sec,
  onMount,
}: {
  sec: EcosystemSection;
  onMount: (el: HTMLDivElement | null) => void;
}) {
  const localRef = useRef<HTMLDivElement>(null);
  const { Icon } = sec;

  const setRefs = (node: HTMLDivElement | null) => {
    localRef.current = node;
    onMount(node);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = localRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty('--y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <div
      ref={setRefs}
      onMouseMove={handleMouseMove}
      className={`group relative w-full overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--card)] p-6 transition-colors duration-500 hover:border-[#3B82F6]/45 sm:rounded-[2rem] sm:p-9 lg:p-10 ${CLAY_CARD_SHADOW}`}
      style={
        {
          '--x': '50%',
          '--y': '50%',
          willChange: 'transform, filter',
          transformOrigin: 'top center',
        } as SpotlightStyle
      }
    >
      {/* Subtle radial cursor sheen */}
      <div
        className="pointer-events-none absolute inset-0 bg-black/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:bg-white/[0.04]"
        style={{
          WebkitMaskImage:
            'radial-gradient(600px circle at var(--x) var(--y), black, transparent 65%)',
          maskImage:
            'radial-gradient(600px circle at var(--x) var(--y), black, transparent 65%)',
        }}
      />

      <div className="relative z-10 flex w-full flex-col gap-5 sm:gap-7">
        <div className="flex w-full flex-col items-start">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--background)] px-3 py-1 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.35),1px_2px_5px_rgba(0,0,0,0.2)] sm:mb-4 sm:px-3.5 sm:py-1.5">
            <Icon size={14} className="text-[#F46B2C]" strokeWidth={2.5} />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)] sm:text-[11px]">
              {sec.tag}
            </span>
          </div>

          <h3 className="mb-2 text-2xl font-black leading-[1.08] tracking-[-0.025em] text-[var(--text-main)] sm:mb-3 sm:text-3xl lg:text-4xl">
            {sec.title}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {sec.description}
          </p>
        </div>

        {/* Clay inset stage */}
        <div
          className={`relative flex aspect-[4/3] max-h-[240px] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--background)] sm:aspect-[24/8] sm:max-h-[280px] sm:rounded-2xl ${CLAY_INSET_WELL}`}
        >
          <div className="pointer-events-none absolute inset-0 h-full w-full opacity-80 transition-opacity duration-700 group-hover:opacity-100">
            <EcosystemAnimation id={sec.id} />
          </div>

          {/* Solid clay badge (no glassmorphism) */}
          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--card)] px-2.5 py-1.5 shadow-[3px_3px_8px_rgba(0,0,0,0.4),inset_1px_1px_1px_rgba(255,255,255,0.06)] sm:bottom-4 sm:left-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)] opacity-50 transition-colors duration-500 group-hover:bg-[#F46B2C] group-hover:opacity-100" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-muted)] sm:text-[10px]">
              Glimpse
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EcosystemShowcase() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let frame: number;

    const update = () => {
      const vh = window.innerHeight;
      const rects = cardRefs.current.map((card) => card?.getBoundingClientRect());

      for (let i = 0; i < SECTIONS.length - 1; i++) {
        const currentCard = cardRefs.current[i];
        const currentRect = rects[i];
        const nextRect = rects[i + 1];

        if (!currentCard || !currentRect || !nextRect) continue;

        const distance = nextRect.top - currentRect.top;

        let progress = 0;
        const activationDistance = vh * 0.7;

        if (distance < activationDistance) {
          progress = 1 - distance / activationDistance;
        }
        progress = Math.max(0, Math.min(1, progress));

        const scale = 1 - progress * 0.06;
        const translate = progress * 24;
        const dim = 1 - progress * 0.25;

        currentCard.style.transform = `scale(${scale}) translateY(${translate}px)`;
        currentCard.style.filter = `brightness(${dim})`;
      }

      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="relative bg-[var(--background)] px-4 transition-colors duration-300 sm:px-6">
      <div className="mx-auto max-w-4xl pb-12 pt-20 text-center sm:pb-16 sm:pt-28">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#70A9FF] sm:text-[11px]">
          Inside zQuab
        </p>
        <h2 className="text-3xl font-black tracking-[-0.03em] text-[var(--text-main)] sm:text-4xl md:text-5xl">
          Something new is taking shape.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Four ways people and creators will collide—built for real-time energy, not passive scrolling.
        </p>
      </div>

      <div className="mx-auto flex max-w-4xl flex-col gap-16 px-0 pb-20 md:gap-24 md:pb-28">
        {SECTIONS.map((sec, i) => (
          <div
            key={sec.id}
            className="sticky"
            style={{
              top: `calc(4.5rem + ${i * 0.85}rem)`,
              zIndex: i + 1,
            }}
          >
            <SpotlightCard
              sec={sec}
              onMount={(el) => {
                cardRefs.current[i] = el;
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}