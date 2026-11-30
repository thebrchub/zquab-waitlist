import { type ElementType, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Heart,
  MessageCircle,
  Users,
  Video,
  Globe2,
  Sparkles,
  Hammer,
  Volume2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO.tsx';

const BLUE = '#2878F0';
const ORANGE = '#F46B2C';

const clayCardShadow =
  'shadow-[10px_10px_22px_rgba(0,0,0,0.48),-4px_-4px_12px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-2px_-2px_5px_rgba(0,0,0,0.35)]';

const clayInsetBox =
  'shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55),inset_-2px_-2px_6px_rgba(255,255,255,0.03)]';

const clayOrangeBtn =
  'bg-[#F46B2C] text-white border border-[#ff9a6d]/30 shadow-[6px_7px_13px_rgba(0,0,0,0.38),-2px_-2px_7px_rgba(255,255,255,0.04),inset_2px_2px_4px_rgba(255,255,255,0.24),inset_-2px_-2px_4px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] active:translate-y-0 active:scale-[0.99]';

const clayBlueBtn =
  'bg-[#182842] text-[#9ec5ff] border border-[#2878F0]/35 shadow-[5px_6px_12px_rgba(0,0,0,0.38),-2px_-2px_6px_rgba(255,255,255,0.03),inset_1px_1px_3px_rgba(145,187,255,0.16),inset_-2px_-2px_4px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e3354] hover:text-white active:translate-y-0 active:scale-[0.99]';

const experiences = [
  {
    icon: Video,
    number: '01',
    title: 'Live experiences',
    description:
      'A space where creators can share moments, express themselves and bring communities together.',
    accent: 'orange',
  },
  {
    icon: MessageCircle,
    number: '02',
    title: 'New connections',
    description:
      'Opportunities to discover and connect with people you might never have met otherwise.',
    accent: 'blue',
  },
  {
    icon: Globe2,
    number: '03',
    title: 'Growing communities',
    description:
      'A social ecosystem where interests, creators and people can find their place.',
    accent: 'orange',
  },
];

const values = [
  {
    icon: Users,
    number: '01',
    title: 'People over numbers',
    description:
      'Social experiences should be about the people you meet, not just the numbers on a screen.',
    accent: 'blue',
  },
  {
    icon: Compass,
    number: '02',
    title: 'Discovery without limits',
    description:
      'There are interesting people, ideas and communities beyond your usual digital circle.',
    accent: 'orange',
  },
  {
    icon: Heart,
    number: '03',
    title: 'Connection that matters',
    description:
      'We believe technology should bring people closer and create opportunities for genuine interaction.',
    accent: 'blue',
  },
];

function ClayIcon({
  icon: Icon,
  accent = 'orange',
  size = 22,
}: {
  icon: ElementType;
  accent?: string;
  size?: number;
}) {
  const color = accent === 'blue' ? BLUE : ORANGE;

  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${clayInsetBox}`}
      style={{
        borderColor: `${color}44`,
        backgroundColor: `${color}18`,
        color: accent === 'blue' ? '#70A9FF' : '#ff9b6d',
      }}
    >
      <Icon size={size} strokeWidth={1.8} />
    </div>
  );
}

export default function About() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    const audio = new Audio('/zquab-aud.mp3');
    audio.preload = 'metadata';

    const handleEnded = () => setIsPlayingAudio(false);
    const handleError = () => setIsPlayingAudio(false);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  const handlePlayPronunciation = () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    setIsPlayingAudio(true);
    audio.play().catch(() => {
      setIsPlayingAudio(false);
    });
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="About zQuab | A New Social Experience"
        description="Discover the vision behind zQuab (pronounced zee-quab) — a social ecosystem built around people, discovery and meaningful connections."
        path="/about"
      />

      {/* BACKGROUND ATMOSPHERE */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-[30rem] right-[-12rem] h-[48rem] w-[48rem] rounded-full bg-[#2878F0]/[0.12] blur-[160px]" />
        <div className="absolute -top-[20rem] left-[-20rem] h-[38rem] w-[38rem] rounded-full bg-[#F46B2C]/[0.07] blur-[160px]" />
        <div className="absolute bottom-[-15rem] right-[8%] h-[30rem] w-[30rem] rounded-full bg-[#2878F0]/[0.055] blur-[150px]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#ffffff_0.65px,transparent_0.65px)] [background-size:30px_30px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1320px] flex-col px-5 pb-8 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pt-40">
        {/* HERO */}
        <section className="relative grid items-center gap-12 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28">
          {/* LEFT: MAIN STORY */}
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 inline-flex max-w-full items-center gap-2 rounded-full border border-[#2878F0]/30 bg-[#131d2e] px-4 py-2 shadow-[4px_4px_10px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.07)]"
            >
              <span className="whitespace-nowrap text-[11px] font-semibold tracking-[0.13em] text-[#91BBFF] sm:text-xs">
                A NEW KIND OF SOCIAL
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="max-w-[760px] text-[clamp(3rem,6.5vw,6rem)] font-semibold leading-[1.06] tracking-[-0.055em] text-white"
            >
              The world is full
              <br />
              of people you
              <br />
              <span className="text-[#F46B2C]">haven&apos;t met.</span>
            </motion.h1>

            {/* PRONUNCIATION PILL */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <button
                type="button"
                onClick={handlePlayPronunciation}
                aria-label="Listen to how zQuab is pronounced: zee-quab · /ˈziː.kwɒb/"
                className={`group inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#151619] px-4 py-2 text-xs text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2878F0]/45 hover:bg-[#1a1d24] hover:text-white active:translate-y-0 active:scale-[0.98] sm:text-sm ${clayInsetBox}`}
              >
                <span className="whitespace-nowrap font-semibold text-white">
                  zQuab
                </span>
                <span className="text-white/30">·</span>
                <span className="whitespace-nowrap text-white/55">
                  pronounced{' '}
                  <strong className="font-semibold text-[#91BBFF]">
                    &ldquo;zee-quab&rdquo;
                  </strong>
                </span>
                <span
                  className={`ml-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isPlayingAudio
                      ? 'border-[#F46B2C]/50 bg-[#F46B2C]/20 text-[#ff9b6d]'
                      : 'border-[#2878F0]/35 bg-[#17253d] text-[#70A9FF] group-hover:border-[#2878F0]/60 group-hover:text-white'
                  }`}
                >
                  <Volume2
                    size={14}
                    className={isPlayingAudio ? 'animate-pulse' : ''}
                  />
                </span>
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-[610px] text-base leading-[1.9] text-white/55 sm:text-lg"
            >
              We created zQuab (pronounced{' '}
              <span className="font-medium text-white/80">
                zee-quab · /ˈziː.kwɒb/
              </span>
              ) with a simple thought: social spaces can be more than endless
              scrolling. They can be places to discover, interact, share live
              moments and meet people beyond your everyday circle.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/join"
                className={`group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold ${clayOrangeBtn}`}
              >
                <span>Be part of what&apos;s next</span>
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <span className="text-xs text-white/40">
                Currently in pre-launch — early access rolling out in waves.
              </span>
            </motion.div>
          </div>

          {/* RIGHT: BRAND STATEMENT PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative mx-auto w-full min-w-0 max-w-[440px] lg:ml-auto"
          >
            <div className="pointer-events-none absolute -inset-5 rounded-[2.8rem] bg-gradient-to-br from-[#2878F0]/[0.13] via-transparent to-[#F46B2C]/[0.12] blur-2xl" />

            <div
              className={`relative min-w-0 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] p-7 sm:p-9 ${clayCardShadow}`}
            >
              <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(40,120,240,0.7)_35%,rgba(244,107,44,0.7)_65%,transparent)]" />

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#70A9FF]">
                  THE IDEA BEHIND ZQUAB
                </span>

                <ClayIcon icon={Sparkles} accent="blue" size={19} />
              </div>

              <h2 className="mt-9 text-3xl font-semibold leading-[1.2] tracking-[-0.04em] text-white sm:text-[2.4rem]">
                A little less
                <span className="block text-white/45">scrolling.</span>
                <span className="mt-1 block text-[#F46B2C]">
                  A lot more living.
                </span>
              </h2>

              <div className="my-8 h-px bg-gradient-to-r from-[#2878F0]/40 via-white/[0.08] to-transparent" />

              <p className="text-sm leading-7 text-white/50">
                Modern feeds optimize for passive watching, while real
                conversations often get lost in noise.
              </p>

              <p className="mt-4 text-sm leading-7 text-white/50">
                zQuab is shaped around spontaneous rooms, creator-led stages,
                tight-knit circles, and direct human interaction.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-[#2878F0]" />
                <div className="h-2 w-2 rounded-full bg-[#F46B2C]" />
                <span className="ml-1 text-xs tracking-wide text-white/40">
                  Built around people.
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* MISSION & HOW WE BUILD */}
        <section className="border-y border-white/[0.08] py-16 sm:py-20 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2878F0]">
                OUR THINKING
              </p>

              <h2 className="mt-5 text-3xl font-semibold leading-[1.2] tracking-[-0.045em] text-white sm:text-4xl">
                Social should
                <br />
                feel more
                <span className="text-[#F46B2C]"> human.</span>
              </h2>

              <div className="mt-7 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#2878F0] to-[#F46B2C]" />
            </div>

            <div className="min-w-0 space-y-5 text-base leading-[1.9] text-white/55 sm:text-lg">
              <p>
                The internet has made the world smaller, but meaningful
                connections can still feel difficult to find.
              </p>

              <p>
                We think there is room for a different kind of social
                experience — one that makes discovery feel exciting and
                connecting with people feel natural.
              </p>

              <p>
                That&apos;s the idea behind zQuab. We&apos;re an independent
                team building a focused, real-time platform with clear safety
                boundaries and verified creator onboarding from day one.
              </p>

              <div
                className={`mt-6 flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-[#0c0d10] p-4 text-xs leading-6 text-white/55 sm:text-sm ${clayInsetBox}`}
              >
                <Hammer size={17} className="mt-1 shrink-0 text-[#70A9FF]" />
                <span>
                  Have feedback, creator questions, or safety concerns as we
                  prepare for launch? Visit{' '}
                  <Link
                    to="/contact"
                    className="font-semibold text-white underline hover:text-[#70A9FF]"
                  >
                    Contact
                  </Link>{' '}
                  or review our{' '}
                  <Link
                    to="/safety"
                    className="font-semibold text-white underline hover:text-[#ff9b6d]"
                  >
                    Safety
                  </Link>{' '}
                  standards.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WE'RE BUILDING */}
        <section className="py-20 sm:py-24 lg:py-28">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F46B2C]">
                THE ZQUAB ECOSYSTEM
              </p>

              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-5xl">
                Different ways to
                <span className="text-white/45"> experience social.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/45">
              We&apos;re working towards a social space that brings different
              experiences together, rather than keeping them separate.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {experiences.map((item, index) => {
              const Icon = item.icon;
              const isBlue = item.accent === 'blue';
              const accent = isBlue ? BLUE : ORANGE;

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.09 }}
                  className={`group relative min-w-0 overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-[#141518] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-[#191a1d] ${clayCardShadow}`}
                >
                  <div
                    className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                    style={{ backgroundColor: `${accent}30` }}
                  />

                  <div className="relative flex items-center justify-between">
                    <ClayIcon icon={Icon} accent={item.accent} />

                    <span className="text-xs font-medium tracking-[0.15em] text-white/25">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="relative mt-9 text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-7 text-white/45">
                    {item.description}
                  </p>

                  <div
                    className="absolute bottom-0 left-7 right-7 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(to right, transparent, ${accent}80, transparent)`,
                    }}
                  />
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* VALUES */}
        <section className="border-t border-white/[0.08] py-20 sm:py-24 lg:py-28">
          <div className="mb-12">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2878F0]">
              WHAT MATTERS TO US
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-5xl">
              Built around
              <span className="text-white/45"> people.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.09 }}
                className={`min-w-0 rounded-[1.7rem] border border-white/[0.08] bg-[#141518] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2878F0]/25 ${clayCardShadow}`}
              >
                <div className="flex items-center justify-between">
                  <ClayIcon icon={value.icon} accent={value.accent} />

                  <span className="text-xs font-medium tracking-[0.15em] text-white/25">
                    {value.number}
                  </span>
                </div>

                <h3 className="mt-8 text-lg font-semibold tracking-tight text-white">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/45">
                  {value.description}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          className={`relative mb-12 min-w-0 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] px-6 py-12 text-center sm:px-12 sm:py-16 ${clayCardShadow}`}
        >
          <div className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full bg-[#2878F0]/[0.13] blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#F46B2C]/[0.10] blur-[100px]" />

          <div className="relative z-10">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#70A9FF]">
              THE BEGINNING OF SOMETHING NEW
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-5xl">
              Your next connection could start here.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
              We&apos;re building zQuab one step at a time. Come be part of
              the community from the very beginning.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/join"
                className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold ${clayOrangeBtn}`}
              >
                <span>Join the waitlist</span>
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/creators"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold ${clayBlueBtn}`}
              >
                <span>Creator waitlist</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}