import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  AtSign,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  LogIn,
  MessageSquare,
  Shield,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../api/client';
import SEO from '../components/ui/SEO';

const BLUE = '#2878F0';
const ORANGE = '#F46B2C';

const EARLY_MEMBER_AVATARS = [
  {
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    fallback: 'AR',
    bg: 'bg-[#182842] text-[#9ec5ff]',
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    fallback: 'MK',
    bg: 'bg-[#2d1912] text-[#ff9b6d]',
  },
  {
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
    fallback: 'SL',
    bg: 'bg-[#1c1e24] text-white/80',
  },
];

const benefits = [
  {
    icon: AtSign,
    number: '01',
    title: 'Handle locked in',
    description:
      'Your @username is reserved under your account right now, so nobody else can claim it on launch day.',
    accent: 'blue',
  },
  {
    icon: MessageSquare,
    number: '02',
    title: 'First wave invites',
    description:
      'Early access rolls out to verified waitlist members before public registration opens.',
    accent: 'orange',
  },
  {
    icon: Shield,
    number: '03',
    title: 'Built for real people',
    description:
      'Verified accounts mean fewer bots, better conversations, and direct connections you can actually keep.',
    accent: 'blue',
  },
];

const clayCardShadow =
  'shadow-[10px_10px_22px_rgba(0,0,0,0.48),-4px_-4px_12px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-2px_-2px_5px_rgba(0,0,0,0.35)]';

const clayInsetBox =
  'shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55),inset_-2px_-2px_6px_rgba(255,255,255,0.03)]';

const clayOrangeBtn =
  'bg-[#F46B2C] text-white border border-[#ff9a6d]/30 shadow-[6px_7px_13px_rgba(0,0,0,0.38),-2px_-2px_7px_rgba(255,255,255,0.04),inset_2px_2px_4px_rgba(255,255,255,0.24),inset_-2px_-2px_4px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] active:translate-y-0 active:scale-[0.99]';

const clayDarkBtn =
  'bg-[#1c1e24] text-white/85 border border-white/[0.09] shadow-[5px_6px_12px_rgba(0,0,0,0.38),-2px_-2px_6px_rgba(255,255,255,0.03),inset_1px_1px_3px_rgba(255,255,255,0.08),inset_-2px_-2px_4px_rgba(0,0,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#23262d] hover:text-white active:translate-y-0 active:scale-[0.99]';

const clayBlueBtn =
  'bg-[#182842] text-[#9ec5ff] border border-[#2878F0]/35 shadow-[5px_6px_12px_rgba(0,0,0,0.38),-2px_-2px_6px_rgba(255,255,255,0.03),inset_1px_1px_3px_rgba(145,187,255,0.16),inset_-2px_-2px_4px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e3354] hover:text-white active:translate-y-0 active:scale-[0.99]';

export default function UserWaitlist() {
  const { user, isLoading: isAuthLoading, refreshSession } = useAuth();

  const [isJoining, setIsJoining] = useState(false);
  const [joinedLocal, setJoinedLocal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isJoined = Boolean(
    joinedLocal ||
      (user &&
        (user.on_waitlist ||
          user.waitlist_joined ||
          (user as { user_waitlist_joined?: boolean }).user_waitlist_joined)),
  );

  const handleJoinWaitlist = async () => {
    if (!user || !user.username || isJoining) return;

    setIsJoining(true);
    setError(null);

    try {
      await apiClient.post('/waitlist/join', { type: 'user' });
      setJoinedLocal(true);
      await refreshSession();
    } catch (err: unknown) {
      const apiErr = err as { status?: number; message?: string };
      if (apiErr?.status === 409) {
        setJoinedLocal(true);
        await refreshSession();
      } else {
        setError(
          apiErr?.message ||
            'Could not join the waitlist right now. Please try again.',
        );
      }
    } finally {
      setIsJoining(false);
    }
  };

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText('https://zquab.com/join');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard restricted fallback
    }
  };

  const renderRightCardContent = () => {
    // 1. Checking active session
    if (isAuthLoading) {
      return (
        <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 py-8 text-center">
          <Loader2 className="h-7 w-7 animate-spin text-[#2878F0]" />
          <p className="text-sm text-white/45">Checking your account...</p>
        </div>
      );
    }

    // 2. Logged out -> Prompt sign in
    if (!user) {
      return (
        <div className="min-w-0">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#70A9FF]">
                STEP 1 · ACCOUNT REQUIRED
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                Sign in to reserve your spot.
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/45">
                Sign in with Google, claim your permanent @username, and lock in
                your early-access waitlist spot.
              </p>
            </div>

            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2878F0]/30 bg-[#17253d] text-[#70A9FF] ${clayDarkBtn}`}
            >
              <Users size={22} strokeWidth={1.8} />
            </div>
          </div>

          <div
            className={`space-y-3 rounded-2xl border border-white/[0.07] bg-[#0c0d10] p-4 ${clayInsetBox}`}
          >
            <div className="flex items-center gap-3 text-xs text-white/60">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2878F0]/20 font-bold text-[#70A9FF]">
                1
              </span>
              <span>Sign in with your Google account</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2878F0]/20 font-bold text-[#70A9FF]">
                2
              </span>
              <span>Reserve your permanent @username during onboarding</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F46B2C]/20 font-bold text-[#ff9b6d]">
                3
              </span>
              <span>Confirm your spot on the early-access waitlist</span>
            </div>
          </div>

          <Link
            to="/login?next=/join"
            className={`group mt-6 flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold ${clayOrangeBtn}`}
          >
            <LogIn size={17} />
            <span>Log in to continue</span>
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      );
    }

    // 3. Logged in, but hasn't finished onboarding (!user.username)
    if (!user.username) {
      return (
        <div className="min-w-0">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#ff9b6d]">
                STEP 2 · FINISH ONBOARDING
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                Claim your @username first.
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/45">
                You&apos;re signed in! Set up your permanent zQuab handle first so
                we can attach your waitlist spot to your profile.
              </p>
            </div>

            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F46B2C]/30 bg-[#2b1a14] text-[#ff9b6d] ${clayDarkBtn}`}
            >
              <UserCheck size={22} strokeWidth={1.8} />
            </div>
          </div>

          <Link
            to="/onboarding?next=/join"
            className={`group mt-2 flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold ${clayOrangeBtn}`}
          >
            <span>Complete onboarding</span>
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      );
    }

    // 4. Logged in + onboarded + ALREADY JOINED (Returning user view)
    if (isJoined) {
      return (
        <div className="min-w-0">
          <div className="mb-6 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-emerald-400">
                CONFIRMED · ON THE LIST
              </p>
              <h2 className="mt-2.5 break-words text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                You&apos;ve already joined, @{user.username}.
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/55">
                Your handle is locked in and you&apos;re on the early-access
                waitlist. We&apos;ll email you when we go live — eager to have
                you on zQuab!
              </p>
            </div>

            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-[#12261e] text-emerald-400 ${clayDarkBtn}`}
            >
              <CheckCircle2 size={23} strokeWidth={1.9} />
            </div>
          </div>

          {/* Reserved Identity Pill */}
          <div
            className={`flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0c0d10] p-4 ${clayInsetBox}`}
          >
            {user.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={user.username}
                className="h-11 w-11 shrink-0 rounded-full border border-white/10 object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2878F0]/35 bg-[#17253d] text-sm font-bold text-[#70A9FF] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.1)]">
                {user.username.slice(0, 2).toUpperCase()}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                @{user.username}
              </p>
              <p className="truncate text-xs text-white/45">
                {user.email || 'Verified zQuab member'}
              </p>
            </div>

            <span className="shrink-0 rounded-full border border-emerald-400/35 bg-[#12261e] px-3 py-1 text-[11px] font-semibold text-emerald-300 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.08),2px_2px_6px_rgba(0,0,0,0.35)]">
              Reserved
            </span>
          </div>

          {/* Secondary Actions */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCopyInvite}
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold ${clayDarkBtn}`}
            >
              {copied ? (
                <>
                  <Check size={16} className="text-emerald-400" />
                  <span className="text-emerald-300">Invite link copied</span>
                </>
              ) : (
                <>
                  <Copy size={16} className="text-[#70A9FF]" />
                  <span>Share invite link</span>
                </>
              )}
            </button>

            <Link
              to="/creators"
              className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold ${clayBlueBtn}`}
            >
              <span>Creator access</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      );
    }

    // 5. Logged in + onboarded + NOT YET JOINED -> One-click Join
    return (
      <div className="min-w-0">
        <div className="mb-7 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#70A9FF]">
              READY TO RESERVE
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
              Lock in your spot.
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/45">
              Your profile is set. Add your account to the early-access queue
              and we&apos;ll email you when zQuab goes live.
            </p>
          </div>

          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2878F0]/30 bg-[#17253d] text-[#70A9FF] ${clayDarkBtn}`}
          >
            <Sparkles size={22} strokeWidth={1.8} />
          </div>
        </div>

        {/* Logged-in Identity Preview */}
        <div
          className={`flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0c0d10] p-4 ${clayInsetBox}`}
        >
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.username}
              className="h-11 w-11 shrink-0 rounded-full border border-white/10 object-cover"
            />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2878F0]/35 bg-[#17253d] text-sm font-bold text-[#70A9FF] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.1)]">
              {user.username.slice(0, 2).toUpperCase()}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              @{user.username}
            </p>
            <p className="truncate text-xs text-white/45">
              {user.email || 'Signed in & verified'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleJoinWaitlist}
          disabled={isJoining}
          className={`group mt-6 flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:hover:translate-y-0 ${clayOrangeBtn}`}
        >
          {isJoining ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              <span>Reserving your spot...</span>
            </>
          ) : (
            <>
              <span>Join Waitlist</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-red-500/25 bg-[#2a1518] p-3 text-xs leading-5 text-red-300"
          >
            {error}
          </p>
        )}

        <p className="mt-4 text-center text-xs leading-6 text-white/35">
          No spam. Just an email when we go live and your wave unlocks.
        </p>
      </div>
    );
  };

  return (
    <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="Join Waitlist | zQuab"
        description="Reserve your @username and join the early access waitlist for zQuab."
        path="/join"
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
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col px-5 pb-4 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pt-40">
        {/* HERO */}
        <section className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
          {/* LEFT: INTRODUCTION */}
          <div className="relative min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#2878F0]/25 bg-[#131d2e] px-4 py-2.5 ${clayDarkBtn}`}
            >
              

              <span className="text-[11px] font-semibold tracking-[0.13em] text-[#91BBFF] sm:text-xs">
                EARLY ACCESS WAITLIST
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="max-w-[650px] text-[clamp(2.8rem,5.5vw,5.25rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-white"
            >
              The next era of
              <br />
              <span className="relative inline-block text-[#F46B2C]">
                live connection.
                <span className="absolute -bottom-1 left-0 h-[3px] w-[65%] rounded-full bg-[#F46B2C]/50" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-7 max-w-[510px] text-base leading-[1.9] text-white/55 sm:text-lg"
            >
              zQuab is bringing spontaneous conversations, real friendships, and
              creator rooms together in one place. Claim your handle and get in
              before the doors open wide.
            </motion.p>

            {/* HIGHLIGHTS */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:gap-7"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border border-[#F46B2C]/25 bg-[#261813] text-[#ff9b6d] ${clayInsetBox}`}
                >
                  <Check size={14} />
                </span>
                <span className="text-sm text-white/65">
                  Reserve your @username
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border border-[#2878F0]/25 bg-[#152238] text-[#70A9FF] ${clayInsetBox}`}
                >
                  <Check size={14} />
                </span>
                <span className="text-sm text-white/65">
                  Wave 1 early access
                </span>
              </div>
            </motion.div>

            {/* BRAND DETAIL */}
            <div className="mt-12 hidden h-px w-36 bg-gradient-to-r from-[#2878F0]/60 via-[#F46B2C]/50 to-transparent lg:block" />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 hidden items-center gap-3.5 lg:flex"
            >
              <div className="flex -space-x-2.5">
                {EARLY_MEMBER_AVATARS.map((avatar) => (
                  <div
                    key={avatar.fallback}
                    className={`relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-[#090a0c] text-[11px] font-bold shadow-[3px_3px_8px_rgba(0,0,0,0.45),inset_1px_1px_2px_rgba(255,255,255,0.16)] ${avatar.bg}`}
                  >
                    <img
                      src={avatar.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="relative z-10 h-full w-full object-cover"
                    />
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
                      {avatar.fallback}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-white/45">
                Join the first wave of early members.
              </p>
            </motion.div>
          </div>

          {/* RIGHT: AUTH-GATED WAITLIST CARD */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="relative mx-auto w-full min-w-0 max-w-[510px]"
          >
            {/* BLUE + ORANGE AMBIENT GLOW */}
            <div className="pointer-events-none absolute -inset-5 rounded-[2.8rem] bg-gradient-to-br from-[#2878F0]/[0.13] via-transparent to-[#F46B2C]/[0.12] blur-2xl" />

            {/* CLAY PANEL */}
            <div
              className={`relative min-w-0 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] p-6 sm:p-9 ${clayCardShadow}`}
            >
              {/* TOP TAPERED ACCENT */}
              <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(40,120,240,0.7)_35%,rgba(244,107,44,0.7)_65%,transparent)]" />

              {renderRightCardContent()}
            </div>

            {/* CARD DEPTH */}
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
                Be there from day one.
                <span className="text-white/45"> Claim your space.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/45">
              Early waitlist members get priority onboarding and first pick of
              usernames before we open to everyone.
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
                  className={`group relative overflow-hidden rounded-[1.7rem] border border-white/[0.08] bg-[#141518] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-[#191a1d] ${clayCardShadow}`}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${clayInsetBox}`}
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
      </div>
    </main>
  );
}