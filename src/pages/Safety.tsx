import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  EyeOff,
  Flag,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO.tsx';

const BLUE = '#2878F0';
const ORANGE = '#F46B2C';

const pillars = [
  {
    icon: Lock,
    number: '01',
    title: 'Privacy & ephemeral design',
    description:
      'Built around real-time moments rather than permanent clutter. Casual rooms and spontaneous chats are designed to stay focused and low-pressure.',
    accent: 'blue',
  },
  {
    icon: UserCheck,
    number: '02',
    title: 'Creator identity verification',
    description:
      'Creators link established social accounts and verify ownership before receiving creator access, helping prevent impersonation as the platform opens.',
    accent: 'orange',
  },
  {
    icon: Flag,
    number: '03',
    title: 'Fast reporting & boundaries',
    description:
      'Clear reporting pathways, instant blocking/exiting controls, and strict community expectations for 18+ participation and respectful conduct.',
    accent: 'blue',
  },
];

const guidelines = [
  {
    title: '18+ community standard',
    detail: 'zQuab is intended for adults (18 and older). Accounts or activity violating age or safety rules are removed.',
  },
  {
    title: 'Zero tolerance for harassment or harm',
    detail: 'Hate speech, non-consensual content, threats, doxxing, and spam are not allowed in streams, circles, or chats.',
  },
  {
    title: 'Authentic creator representation',
    detail: 'Impersonating another creator or misrepresenting linked profiles during verification is grounds for rejection or removal.',
  },
];

const clayCard =
  'shadow-[10px_10px_22px_rgba(0,0,0,0.48),-4px_-4px_12px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-2px_-2px_5px_rgba(0,0,0,0.35)]';

const clayInset =
  'shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55),inset_-2px_-2px_6px_rgba(255,255,255,0.03)]';

const clayOrangeBtn =
  'bg-[#F46B2C] text-white border border-[#ff9a6d]/30 shadow-[6px_7px_13px_rgba(0,0,0,0.38),-2px_-2px_7px_rgba(255,255,255,0.04),inset_2px_2px_4px_rgba(255,255,255,0.24),inset_-2px_-2px_4px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] active:translate-y-0 active:scale-[0.99]';

const clayDarkPill =
  'bg-[#131d2e] text-[#91BBFF] border border-[#2878F0]/25 shadow-[4px_4px_10px_rgba(0,0,0,0.35),-2px_-2px_6px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.06)]';

export default function Safety() {
  return (
    <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="Safety & Trust | zQuab"
        description="How zQuab approaches safety, creator verification, privacy, and community standards ahead of launch."
        path="/safety"
      />

      {/* BACKGROUND ATMOSPHERE */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-[30rem] right-[-12rem] h-[48rem] w-[48rem] rounded-full bg-[#2878F0]/[0.13] blur-[160px]" />
        <div className="absolute -top-[20rem] left-[-20rem] h-[38rem] w-[38rem] rounded-full bg-[#F46B2C]/[0.07] blur-[160px]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#ffffff_0.65px,transparent_0.65px)] [background-size:30px_30px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col px-5 pb-8 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pt-40">
        {/* HERO */}
        <section className="max-w-3xl min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className={`mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 ${clayDarkPill}`}
          >
            <ShieldCheck size={14} className="text-[#70A9FF]" />
            <span className="text-[11px] font-semibold tracking-[0.14em]">
              SAFETY &amp; TRUST
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.05em] text-white"
          >
            Real connection works best when{' '}
            <span className="text-[#F46B2C]">boundaries are clear.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-6 max-w-2xl text-base leading-8 text-white/55 sm:text-lg"
          >
            zQuab is currently in pre-launch development. As we roll out live
            rooms, creator circles, and spontaneous chat, we are building
            guardrails directly into the product rather than bolting them on
            later.
          </motion.p>
        </section>

        {/* THREE PILLARS */}
        <section className="mt-16 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isBlue = pillar.accent === 'blue';
            const accent = isBlue ? BLUE : ORANGE;

            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`min-w-0 rounded-[1.75rem] border border-white/[0.08] bg-[#141518] p-7 ${clayCard}`}
              >
                <div className="mb-7 flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${clayInset}`}
                    style={{
                      borderColor: `${accent}44`,
                      backgroundColor: `${accent}18`,
                      color: isBlue ? '#70A9FF' : '#ff9b6d',
                    }}
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-medium tracking-[0.12em] text-white/25">
                    {pillar.number}
                  </span>
                </div>

                <h2 className="text-lg font-semibold tracking-tight text-white">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-white/50">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </section>

        {/* BASELINE RULES */}
        <section
          className={`mt-16 rounded-[2rem] border border-white/[0.08] bg-[#151619] p-6 sm:p-9 ${clayCard}`}
        >
          <div className="mb-6 flex items-center gap-2.5">
            <AlertTriangle size={18} className="text-[#ff9b6d]" />
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Baseline expectations across zQuab
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {guidelines.map((item) => (
              <div
                key={item.title}
                className={`min-w-0 rounded-2xl border border-white/[0.07] bg-[#0c0d10] p-5 ${clayInset}`}
              >
                <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-white/50">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-xs text-white/50">
              <EyeOff size={15} className="shrink-0 text-[#70A9FF]" />
              <span>
                Have a safety question or want to report a concern? Reach our
                team directly.
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold ${clayOrangeBtn}`}
              >
                <span>Contact us</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/terms"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/[0.09] bg-[#1c1e24] px-5 py-3 text-sm font-semibold text-white/80 shadow-[4px_4px_10px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.06)] transition hover:text-white"
              >
                
                <span>Terms of Service</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}