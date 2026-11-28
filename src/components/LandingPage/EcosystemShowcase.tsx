import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import {
  Mic,
  Radio,
  Shuffle,
  Sparkles,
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
    tag: 'Live Streams',
    title: 'Hang out in real-time.',
    description:
      'Join your favorite creators while they game, chat, or perform. Drop gifts, join the conversation, and be part of the room.',
    Icon: Radio,
  },
  {
    id: 4,
    tag: 'Creator Studio',
    title: 'Built to spotlight creators.',
    description:
      'Go live, pin moments and drops for your chat, track audience momentum, and turn casual viewers into regulars.',
    Icon: Mic,
  },
  {
    id: 5,
    tag: 'Creator Rooms',
    title: 'Grow a tighter circle.',
    description:
      'Host focused rooms where your community can jump in, interact together, and build recurring energy around what you make.',
    Icon: Users,
  },
  {
    id: 3,
    tag: 'Stranger Chat',
    title: 'Meet someone entirely new.',
    description:
      'The classic zQuab experience. Swipe into an anonymous text chat and instantly match with someone across the globe.',
    Icon: Shuffle,
  },
  {
    id: 6,
    tag: 'Instant Match',
    title: 'Find your next spark fast.',
    description:
      'Pair up effortlessly across shared vibes and interests without awkward setups or endless scrolling.',
    Icon: Sparkles,
  },
];

interface SpotlightStyle extends CSSProperties {
  '--x'?: string;
  '--y'?: string;
}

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
      className="group relative w-full overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--card)] p-6 shadow-2xl shadow-black/5 transition-colors duration-500 hover:border-[#3B82F6]/50 dark:shadow-black/80 sm:rounded-[2rem] sm:p-9 lg:p-10"
      style={
        {
          '--x': '50%',
          '--y': '50%',
          willChange: 'transform, filter',
          transformOrigin: 'top center',
        } as SpotlightStyle
      }
    >
      <div
        className="pointer-events-none absolute inset-0 bg-black/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:bg-white/5"
        style={{
          WebkitMaskImage:
            'radial-gradient(600px circle at var(--x) var(--y), black, transparent 65%)',
          maskImage:
            'radial-gradient(600px circle at var(--x) var(--y), black, transparent 65%)',
        }}
      />

      <div className="relative z-10 flex w-full flex-col gap-5 sm:gap-7">
        <div className="flex w-full flex-col items-start">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--background)] px-3 py-1 sm:mb-4 sm:px-3.5 sm:py-1.5">
            <Icon size={14} className="text-[var(--text-muted)]" strokeWidth={2.5} />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--text-muted)] sm:text-[11px]">
              {sec.tag}
            </span>
          </div>

          <h3 className="mb-2 text-2xl font-black leading-[1.08] tracking-[-0.02em] text-[var(--text-main)] sm:mb-3 sm:text-3xl lg:text-4xl">
            {sec.title}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {sec.description}
          </p>
        </div>

        <div className="relative flex aspect-[4/3] max-h-[240px] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--background)] shadow-inner sm:aspect-[24/8] sm:max-h-[280px] sm:rounded-2xl">
          <div className="pointer-events-none absolute inset-0 h-full w-full opacity-60 transition-opacity duration-700 group-hover:opacity-100">
            <EcosystemAnimation id={sec.id} />
          </div>

          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--card)]/90 px-2.5 py-1.5 shadow-sm backdrop-blur-md sm:bottom-4 sm:left-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)] opacity-50 transition-colors duration-500 group-hover:bg-[#3B82F6] group-hover:opacity-100" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-muted)] sm:text-[10px]">
              Preview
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

        const scale = 1 - progress * 0.08;
        const translate = progress * 30;
        const dim = 1 - progress * 0.3;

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
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] sm:text-[11px]">
          The Ecosystem
        </p>
        <h2 className="text-3xl font-black tracking-[-0.03em] text-[var(--text-main)] sm:text-4xl md:text-5xl">
          One platform, built for people and creators.
        </h2>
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