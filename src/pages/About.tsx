
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Heart,
  MessageCircle,
  Users,
  Video,
  Globe2,
  Zap,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO.tsx';

const BLUE = '#2878F0';
const ORANGE = '#F46B2C';

const clayShadow =
  'shadow-[8px_8px_18px_rgba(0,0,0,0.42),-4px_-4px_12px_rgba(255,255,255,0.025),inset_1px_1px_2px_rgba(255,255,255,0.045)]';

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
  icon: React.ElementType;
  accent?: string;
  size?: number;
}) {
  const color = accent === 'blue' ? BLUE : ORANGE;

  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border shadow-[4px_4px_9px_rgba(0,0,0,0.3),inset_1px_1px_3px_rgba(255,255,255,0.07)]"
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
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090a0c] text-white selection:bg-[#2878F0]/30">

      <SEO
        title="About zQuab | A New Social Experience"
        description="Discover the vision behind zQuab — a social ecosystem built around people, discovery and meaningful connections."
        path="/about"
      />

      {/* BACKGROUND ATMOSPHERE */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Blue brand glow */}
        <div className="absolute -top-[30rem] right-[-12rem] h-[48rem] w-[48rem] rounded-full bg-[#2878F0]/[0.12] blur-[160px]" />

        {/* Orange brand glow */}
        <div className="absolute -top-[20rem] left-[-20rem] h-[38rem] w-[38rem] rounded-full bg-[#F46B2C]/[0.07] blur-[160px]" />

        {/* Lower blue atmosphere */}
        <div className="absolute bottom-[-15rem] right-[8%] h-[30rem] w-[30rem] rounded-full bg-[#2878F0]/[0.055] blur-[150px]" />

        {/* Subtle texture */}
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#ffffff_0.65px,transparent_0.65px)] [background-size:30px_30px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1320px] flex-col px-5 pb-8 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pt-40">

        {/* HERO */}
        <section className="relative grid items-center gap-12 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-28">

          {/* LEFT: MAIN STORY */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#2878F0]/25 bg-[#2878F0]/[0.09] px-4 py-2.5 shadow-[inset_1px_1px_3px_rgba(255,255,255,0.05),2px_3px_8px_rgba(0,0,0,0.25)]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#2878F0]/30 bg-[#2878F0]/15 text-[#70A9FF]">
                <Zap size={13} />
              </span>

              <span className="text-[11px] font-semibold tracking-[0.13em] text-[#91BBFF] sm:text-xs">
                MORE THAN JUST ANOTHER SOCIAL PLATFORM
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
              <span className="text-[#F46B2C]">haven't met.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 max-w-[610px] text-base leading-[1.9] text-white/55 sm:text-lg"
            >
              We created zQuab with a simple thought: social media can be
              more than endless scrolling. It can be a place to discover,
              interact, share experiences and find people beyond your
              everyday world.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/join"
                className="group inline-flex items-center gap-3 rounded-full bg-[#F46B2C] px-6 py-3.5 text-sm font-semibold text-white shadow-[5px_5px_11px_rgba(0,0,0,0.35),inset_2px_2px_4px_rgba(255,255,255,0.2),inset_-2px_-2px_4px_rgba(0,0,0,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] active:scale-95"
              >
                Be part of what's next
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <span className="text-xs text-white/35">
                A new social experience is taking shape.
              </span>
            </motion.div>
          </div>

          {/* RIGHT: BRAND STATEMENT PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[440px] lg:ml-auto"
          >
            <div className="absolute -inset-5 rounded-[2.8rem] bg-gradient-to-br from-[#2878F0]/[0.13] via-transparent to-[#F46B2C]/[0.12] blur-2xl" />

            <div
              className={`relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] p-7 sm:p-9 ${clayShadow}`}
            >
              {/* Top gradient accent */}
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
                The internet has made the world smaller, but meaningful
                connections can still feel difficult to find.
              </p>

              <p className="mt-4 text-sm leading-7 text-white/50">
                We think there is room for a different kind of social
                experience — one that makes discovery feel exciting and
                connecting with people feel natural.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-[#2878F0] shadow-[0_0_12px_rgba(40,120,240,0.7)]" />
                <div className="h-2 w-2 rounded-full bg-[#F46B2C] shadow-[0_0_12px_rgba(244,107,44,0.6)]" />
                <span className="ml-1 text-xs tracking-wide text-white/35">
                  Built around people.
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* MISSION */}
        <section className="border-y border-white/[0.08] py-16 sm:py-20 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>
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

            <div className="space-y-5 text-base leading-[1.9] text-white/55 sm:text-lg">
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
                That's the idea behind zQuab. We're bringing together
                people, creators and communities in one evolving social
                ecosystem.
              </p>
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
              We're working towards a social space that brings different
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
                  className={`group relative overflow-hidden rounded-[1.7rem] border border-white/[0.075] bg-[#141518] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-[#191a1d] ${clayShadow}`}
                >
                  <div className="absolute right-0 top-0 h-28 w-28 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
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

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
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
                className={`rounded-[1.7rem] border border-white/[0.075] bg-[#141518] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2878F0]/25 ${clayShadow}`}
              >
                <div className="flex items-center justify-between">
                  <ClayIcon
                    icon={value.icon}
                    accent={value.accent}
                  />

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
        <section className={`relative mb-12 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] px-6 py-12 text-center sm:px-12 sm:py-16 ${clayShadow}`}>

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
              We're building zQuab one step at a time. Come be part of
              the community from the very beginning.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                to="/join"
                className="group inline-flex items-center gap-2 rounded-full bg-[#F46B2C] px-6 py-3.5 text-sm font-semibold text-white shadow-[5px_5px_11px_rgba(0,0,0,0.35),inset_2px_2px_4px_rgba(255,255,255,0.2),inset_-2px_-2px_4px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#ff793f] active:scale-95"
              >
                Join the waitlist
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/creators"
                className="inline-flex items-center gap-2 rounded-full border border-[#2878F0]/35 bg-[#2878F0]/[0.08] px-6 py-3.5 text-sm font-semibold text-[#91BBFF] shadow-[inset_1px_1px_3px_rgba(255,255,255,0.04),3px_3px_8px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#2878F0]/[0.15]"
              >
                Creator waitlist
              </Link>
            </div>
          </div>
        </section>

      
      </div>
    </main>
  );
}
