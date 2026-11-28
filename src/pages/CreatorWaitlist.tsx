import { type FormEvent, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Globe2,
  Loader2,
  LogIn,
  Mic2,
  Sparkles,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../api/client';
import SEO from '../components/ui/SEO.tsx';

const BLUE = '#2878F0';
const ORANGE = '#F46B2C';

const benefits = [
  {
    icon: Zap,
    number: '01',
    title: 'First in line',
    description:
      'Get early access to zQuab before the wider launch. Experience what we are building from day one.',
    accent: 'orange',
  },
  {
    icon: Globe2,
    number: '02',
    title: 'Find your audience',
    description:
      'Bring your interests, creativity and personality to a place where new connections can happen.',
    accent: 'blue',
  },
  {
    icon: Users,
    number: '03',
    title: 'Build with us',
    description:
      'Your feedback matters. Help shape the creator experience and influence what comes next.',
    accent: 'orange',
  },
];

const clayShadow =
  'shadow-[8px_8px_18px_rgba(0,0,0,0.42),-4px_-4px_12px_rgba(255,255,255,0.025),inset_1px_1px_2px_rgba(255,255,255,0.045)]';

const inputClass =
  'w-full rounded-2xl border border-white/[0.07] bg-[#090a0c] px-4 py-3.5 text-sm text-white outline-none shadow-[inset_4px_4px_9px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_rgba(255,255,255,0.025)] placeholder:text-white/25 transition-all duration-200 focus:border-[#F46B2C]/50 focus:shadow-[inset_3px_3px_7px_rgba(0,0,0,0.45),0_0_0_3px_rgba(244,107,44,0.08)]';

export default function CreatorWaitlist() {
  const { user, isLoading: isAuthLoading, refreshSession } = useAuth();

  const [creatorName, setCreatorName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appliedLocal, setAppliedLocal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Pre-fill creator name & email from authenticated user session
  useEffect(() => {
    if (!user) return;
    setCreatorName((prev) => prev || user.username || user.name || '');
    setEmail((prev) => prev || user.email || '');
  }, [user]);

  const hasApplied = Boolean(
    appliedLocal ||
      (user &&
        (user.is_creator ||
          (user.approval_status && user.approval_status !== 'none'))),
  );

  const statusLabel =
    user?.approval_status === 'approved'
      ? 'Approved Creator'
      : user?.approval_status === 'rejected'
        ? 'Reviewed'
        : 'Under Review';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !user.username || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      // TODO: Confirm final creator waitlist endpoint path with your backend
      await apiClient.post('/waitlist/creator', {
        creator_name: creatorName.trim() || user.username,
        email: email.trim() || user.email,
        platform: platform.trim() || undefined,
      });

      setAppliedLocal(true);
      await refreshSession();
    } catch (err: any) {
      if (err?.status === 409) {
        setAppliedLocal(true);
        await refreshSession();
      } else {
        setErrorMessage(
          err?.message ||
            'Could not submit your creator application right now. Please try again.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const renderFormCardBody = () => {
    // 1. Session check in progress
    if (isAuthLoading) {
      return (
        <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 py-8 text-center">
          <Loader2 className="h-7 w-7 animate-spin text-[#2878F0]" />
          <p className="text-sm text-white/45">Checking your account...</p>
        </div>
      );
    }

    // 2. Not logged in -> Prompt login with ?next=/creators
    if (!user) {
      return (
        <div>
          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#70A9FF]">
                CREATOR ACCESS
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                Sign in to apply early.
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/45">
                Log in with Google and claim your @username first so we can tie
                your creator application to your account.
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2878F0]/25 bg-[#2878F0]/[0.11] text-[#70A9FF] shadow-[4px_4px_9px_rgba(0,0,0,0.3),inset_1px_1px_3px_rgba(255,255,255,0.08)]">
              <Mic2 size={22} strokeWidth={1.8} />
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/[0.06] bg-[#090a0c] p-4 shadow-[inset_3px_3px_7px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-3 text-xs text-white/60">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2878F0]/15 font-bold text-[#70A9FF]">
                1
              </span>
              <span>Sign in with your Google account</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2878F0]/15 font-bold text-[#70A9FF]">
                2
              </span>
              <span>Reserve your permanent @username during onboarding</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F46B2C]/15 font-bold text-[#ff9b6d]">
                3
              </span>
              <span>Submit your creator details for our team to review</span>
            </div>
          </div>

          <Link
            to="/login?next=/creators"
            className="group mt-6 flex w-full items-center justify-center gap-3 rounded-2xl border border-[#ff9a6d]/30 bg-[#F46B2C] px-5 py-4 text-sm font-semibold text-white shadow-[6px_7px_13px_rgba(0,0,0,0.35),-2px_-2px_7px_rgba(255,255,255,0.035),inset_2px_2px_4px_rgba(255,255,255,0.22),inset_-2px_-2px_4px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] hover:shadow-[8px_9px_16px_rgba(0,0,0,0.35),inset_2px_2px_4px_rgba(255,255,255,0.25)] active:translate-y-0 active:scale-[0.99]"
          >
            <LogIn size={17} />
            Log in to apply
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      );
    }

    // 3. Logged in, but onboarding incomplete (!user.username)
    if (!user.username) {
      return (
        <div>
          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#ff9b6d]">
                FINISH ONBOARDING
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                Claim your @username first.
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/45">
                Complete your profile setup before applying to the founding
                creator waitlist.
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F46B2C]/25 bg-[#F46B2C]/[0.11] text-[#ff9b6d] shadow-[4px_4px_9px_rgba(0,0,0,0.3),inset_1px_1px_3px_rgba(255,255,255,0.08)]">
              <UserCheck size={22} strokeWidth={1.8} />
            </div>
          </div>

          <Link
            to="/onboarding?next=/creators"
            className="group mt-2 flex w-full items-center justify-center gap-3 rounded-2xl border border-[#ff9a6d]/30 bg-[#F46B2C] px-5 py-4 text-sm font-semibold text-white shadow-[6px_7px_13px_rgba(0,0,0,0.35),-2px_-2px_7px_rgba(255,255,255,0.035),inset_2px_2px_4px_rgba(255,255,255,0.22),inset_-2px_-2px_4px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] hover:shadow-[8px_9px_16px_rgba(0,0,0,0.35),inset_2px_2px_4px_rgba(255,255,255,0.25)] active:translate-y-0 active:scale-[0.99]"
          >
            Complete onboarding
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      );
    }

    // 4. Already applied for creator waitlist
    if (hasApplied) {
      return (
        <div>
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-emerald-400">
                APPLICATION RECEIVED
              </p>

              <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                You&apos;re on the creator list, @{user.username}.
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/50">
                Our team reviews creator applications in batches. We&apos;ll
                reach out once your early access is ready.
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-400 shadow-[4px_4px_9px_rgba(0,0,0,0.3),inset_1px_1px_3px_rgba(255,255,255,0.08)]">
              <CheckCircle2 size={23} strokeWidth={1.9} />
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/[0.07] bg-[#090a0c] p-4 shadow-[inset_4px_4px_9px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_rgba(255,255,255,0.025)]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-white/45">Reserved handle</span>
              <span className="text-sm font-semibold text-white">
                @{user.username}
              </span>
            </div>

            {platform.trim() && (
              <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
                <span className="text-xs text-white/45">Where you create</span>
                <span className="truncate text-xs font-medium text-white/75">
                  {platform.trim()}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
              <span className="text-xs text-white/45">Status</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2878F0]/30 bg-[#2878F0]/15 px-3 py-1 text-[11px] font-semibold text-[#91BBFF]">
                <Clock size={12} />
                {statusLabel}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/join"
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[#090a0c] px-4 py-3.5 text-sm font-semibold text-white/80 shadow-[inset_3px_3px_7px_rgba(0,0,0,0.45),inset_-2px_-2px_5px_rgba(255,255,255,0.02)] transition hover:border-white/20 hover:text-white active:scale-[0.99]"
            >
              <span>User waitlist</span>
              <ArrowRight size={15} />
            </Link>

            <Link
              to="/about"
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#2878F0]/30 bg-[#2878F0]/15 px-5 py-3.5 text-sm font-semibold text-[#91BBFF] transition hover:bg-[#2878F0]/25 hover:text-white active:scale-[0.99]"
            >
              <span>About zQuab</span>
            </Link>
          </div>
        </div>
      );
    }

    // 5. Logged in + onboarded + not applied yet -> Creator application form
    return (
      <div>
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#70A9FF]">
              CREATOR ACCESS · @{user.username}
            </p>

            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
              Make your mark early.
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/45">
              A few details. That&apos;s all we need to get started.
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2878F0]/25 bg-[#2878F0]/[0.11] text-[#70A9FF] shadow-[4px_4px_9px_rgba(0,0,0,0.3),inset_1px_1px_3px_rgba(255,255,255,0.08)]">
            <Mic2 size={22} strokeWidth={1.8} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="creator-name"
              className="mb-2.5 block text-[13px] font-medium text-white/75"
            >
              Creator name
            </label>

            <input
              id="creator-name"
              value={creatorName}
              onChange={(event) => setCreatorName(event.target.value)}
              required
              placeholder="What should we call you?"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="creator-email"
              className="mb-2.5 block text-[13px] font-medium text-white/75"
            >
              Email address
            </label>

            <input
              id="creator-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="creator-platform"
              className="mb-2.5 block text-[13px] font-medium text-white/75"
            >
              Where do you create?
              <span className="ml-2 text-white/30">(Optional)</span>
            </label>

            <input
              id="creator-platform"
              value={platform}
              onChange={(event) => setPlatform(event.target.value)}
              placeholder="Instagram, YouTube, gaming, music..."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group mt-2 flex w-full items-center justify-center gap-3 rounded-2xl border border-[#ff9a6d]/30 bg-[#F46B2C] px-5 py-4 text-sm font-semibold text-white shadow-[6px_7px_13px_rgba(0,0,0,0.35),-2px_-2px_7px_rgba(255,255,255,0.035),inset_2px_2px_4px_rgba(255,255,255,0.22),inset_-2px_-2px_4px_rgba(0,0,0,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] hover:shadow-[8px_9px_16px_rgba(0,0,0,0.35),inset_2px_2px_4px_rgba(255,255,255,0.25)] active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                <span>Submitting application...</span>
              </>
            ) : (
              <>
                <span>Join the creator waitlist</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            )}
          </button>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-sm leading-6 text-red-300"
            >
              {errorMessage}
            </p>
          )}

          <p className="text-center text-xs leading-6 text-white/35">
            No spam. Just meaningful updates as zQuab gets closer to launch.
          </p>
        </form>
      </div>
    );
  };

  return (
    <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="Creator Waitlist | zQuab"
        description="Get early access to zQuab as a creator. Join the founding creator waitlist."
        path="/creators"
      />

      {/* BACKGROUND ATMOSPHERE */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* BLUE BRAND GLOW - EXTENDS BEHIND NAVBAR */}
        <div className="absolute -top-[30rem] right-[-12rem] h-[48rem] w-[48rem] rounded-full bg-[#2878F0]/[0.13] blur-[160px]" />

        {/* ORANGE BRAND GLOW - EXTENDS BEHIND NAVBAR */}
        <div className="absolute -top-[20rem] left-[-20rem] h-[38rem] w-[38rem] rounded-full bg-[#F46B2C]/[0.07] blur-[160px]" />

        {/* SECONDARY BLUE ATMOSPHERE */}
        <div className="absolute bottom-[-15rem] right-[10%] h-[28rem] w-[28rem] rounded-full bg-[#2878F0]/[0.055] blur-[140px]" />

        {/* SUBTLE TEXTURE */}
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#ffffff_0.65px,transparent_0.65px)] [background-size:30px_30px]" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col px-5 pb-4 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pt-40">
        {/* HERO */}
        <section className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
          {/* LEFT: INTRODUCTION */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#2878F0]/25 bg-[#2878F0]/[0.09] px-4 py-2.5 shadow-[inset_1px_1px_3px_rgba(255,255,255,0.05),2px_3px_8px_rgba(0,0,0,0.25)]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#2878F0]/30 bg-[#2878F0]/15 text-[#70A9FF]">
                <Sparkles size={13} />
              </span>

              <span className="text-[11px] font-semibold tracking-[0.13em] text-[#91BBFF] sm:text-xs">
                FOUNDING CREATOR PROGRAMME
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="max-w-[650px] text-[clamp(2.8rem,5.5vw,5.25rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-white"
            >
              Your next audience
              <br />
              is{' '}
              <span className="relative inline-block text-[#F46B2C]">
                out there.
                <span className="absolute -bottom-1 left-0 h-[3px] w-[65%] rounded-full bg-[#F46B2C]/50" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-7 max-w-[510px] text-base leading-[1.9] text-white/55 sm:text-lg"
            >
              A new space for creators, communities and conversations is taking
              shape. Get in early, meet your people and help us build something
              worth being part of.
            </motion.p>

            {/* HIGHLIGHTS */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:gap-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F46B2C]/20 bg-[#F46B2C]/10 text-[#ff9b6d] shadow-[inset_1px_1px_3px_rgba(255,255,255,0.06)]">
                  <Check size={14} />
                </span>
                <span className="text-sm text-white/65">Early access</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#2878F0]/25 bg-[#2878F0]/10 text-[#70A9FF] shadow-[inset_1px_1px_3px_rgba(255,255,255,0.06)]">
                  <Check size={14} />
                </span>
                <span className="text-sm text-white/65">
                  Help shape the platform
                </span>
              </div>
            </motion.div>

            {/* BRAND DETAIL */}
            <div className="mt-12 hidden h-px w-36 bg-gradient-to-r from-[#2878F0]/60 via-[#F46B2C]/50 to-transparent lg:block" />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 hidden items-center gap-3 lg:flex"
            >
              <div className="flex -space-x-2">
                <span className="h-8 w-8 rounded-full border-2 border-[#090a0c] bg-[#29201b]" />
                <span className="h-8 w-8 rounded-full border-2 border-[#090a0c] bg-[#593523]" />
                <span className="h-8 w-8 rounded-full border-2 border-[#090a0c] bg-[#2878F0]" />
              </div>

              <p className="text-xs text-white/40">
                Be part of the first wave of creators.
              </p>
            </motion.div>
          </div>

          {/* RIGHT: CREATOR FORM / STATUS */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="relative mx-auto w-full max-w-[510px]"
          >
            {/* BLUE + ORANGE AMBIENT GLOW */}
            <div className="absolute -inset-5 rounded-[2.8rem] bg-gradient-to-br from-[#2878F0]/[0.13] via-transparent to-[#F46B2C]/[0.12] blur-2xl" />

            {/* CLAY FORM PANEL */}
            <div
              id="creator-form"
              className={`relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] p-6 sm:p-9 ${clayShadow}`}
            >
              {/* Top tapered gradient accent */}
              <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(40,120,240,0.7)_35%,rgba(244,107,44,0.7)_65%,transparent)]" />

              {renderFormCardBody()}
            </div>

            {/* FORM DEPTH */}
            <div className="pointer-events-none absolute -bottom-2 left-10 right-10 -z-10 h-8 rounded-full bg-black/50 blur-xl" />
          </motion.div>
        </section>

        {/* BENEFITS */}
        <section className="mt-24 border-t border-white/[0.08] py-16 sm:mt-32 sm:py-20">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2878F0]">
                WHY JOIN EARLY?
              </p>

              <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl">
                Don&apos;t just join the platform.
                <span className="text-white/45"> Help shape it.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/45">
              We&apos;re building with creators, not simply building another
              platform and asking people to adapt.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              const isBlue = benefit.accent === 'blue';
              const accent = isBlue ? BLUE : ORANGE;

              return (
                <motion.article
                  key={benefit.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.09,
                  }}
                  className="group relative overflow-hidden rounded-[1.7rem] border border-white/[0.075] bg-[#141518] p-7 shadow-[8px_8px_18px_rgba(0,0,0,0.42),-4px_-4px_12px_rgba(255,255,255,0.025),inset_1px_1px_2px_rgba(255,255,255,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-[#191a1d]"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border shadow-[4px_4px_9px_rgba(0,0,0,0.3),inset_1px_1px_3px_rgba(255,255,255,0.07)] transition-transform duration-300 group-hover:scale-105"
                      style={{
                        borderColor: `${accent}44`,
                        backgroundColor: `${accent}18`,
                        color: isBlue ? '#70A9FF' : '#ff9b6d',
                      }}
                    >
                      <Icon size={21} strokeWidth={1.8} />
                    </div>

                    <span className="text-xs font-medium tracking-[0.12em] text-white/25">
                      {benefit.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/45">
                    {benefit.description}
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

        {/* BOTTOM CTA */}
        <section className="relative mb-6 overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#151619] px-6 py-10 text-center shadow-[8px_8px_18px_rgba(0,0,0,0.4),-3px_-3px_10px_rgba(255,255,255,0.02),inset_1px_1px_3px_rgba(255,255,255,0.04)] sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full bg-[#2878F0]/[0.10] blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#F46B2C]/[0.09] blur-[90px]" />

          <div className="relative z-10">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2878F0]">
              YOUR NEXT CHAPTER STARTS HERE
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">
              Ready to be part of what&apos;s next?
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/45">
              Get your name on the list and be among the first creators to
              experience zQuab.
            </p>

            <a
              href="#creator-form"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#F46B2C] px-6 py-3.5 text-sm font-semibold text-white shadow-[5px_5px_11px_rgba(0,0,0,0.35),inset_2px_2px_4px_rgba(255,255,255,0.2),inset_-2px_-2px_4px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#ff793f] active:scale-95"
            >
              Join the creator list
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}