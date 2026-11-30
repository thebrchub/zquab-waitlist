import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Copy,
  Globe2,
  HeartHandshake,
  Info,
  Loader2,
  LogIn,
  Mic2,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../api/client';
import SEO from '../components/ui/SEO.tsx';
import PrelaunchFAQ, { type FAQItem } from '../components/PrelaunchFAQ.tsx';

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

const CREATOR_FAQS: FAQItem[] = [
  {
    question: 'Who is eligible for the Founding Creator Programme?',
    answer:
      'The Founding Creator Programme is open to active creators who already have an established audience on platforms like YouTube, Instagram, X, Twitch, or TikTok. If you are joining as a viewer or community member, please use the regular Early Access Waitlist instead.',
  },
  {
    question: 'Why do I need to link at least two social accounts?',
    answer:
      'Linking two or more established profiles—and placing your unique zQuab verification link in those bios during review—lets our team confirm you are the real owner and prevents impersonators from claiming your handle.',
  },
  {
    question: 'What if I do not have an established audience yet?',
    answer:
      'You can still reserve your permanent @username and get Wave 1 access through our standard User Waitlist at /join. Once you build momentum on zQuab after launch, you will be able to apply for creator tools from inside the app.',
  },
  {
    question: 'Can I remove the verification link from my bio after approval?',
    answer:
      'Yes. Keep your zQuab profile link in your submitted social bios while your status shows Pending Review. As soon as your application is approved, you are free to remove it.',
  },
  {
    question: 'How long does creator review take?',
    answer:
      'Our team reviews applications in batches ahead of launch. You will receive an email as soon as your creator verification is approved and your early-access wave unlocks.',
  },
];

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const XBrandIcon = ({ active }: { active: boolean }) => (
  <img
    src="/x-w.svg"
    alt=""
    aria-hidden="true"
    className={`h-4 w-4 shrink-0 object-contain transition-all duration-200 ${
      active
        ? 'scale-105 opacity-100'
        : 'opacity-40 group-focus-within:scale-105 group-focus-within:opacity-100'
    }`}
  />
);

const GlobeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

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
    title: 'Bring your community',
    description:
      'Host real-time stages and tighter inner circles for the audience you have already built elsewhere.',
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

const earningPillars = [
  {
    icon: Coins,
    number: '01',
    title: 'Higher earning upside',
    description:
      'Built to give creators stronger earning chances than traditional streaming platforms that take heavy cuts along the way.',
    accent: 'orange',
  },
  {
    icon: HeartHandshake,
    number: '02',
    title: 'Direct audience support',
    description:
      'Turn live rooms and inner circles into genuine community backing rather than relying solely on unpredictable ad views.',
    accent: 'blue',
  },
  {
    icon: TrendingUp,
    number: '03',
    title: 'Early creator advantage',
    description:
      'Founding creators get first-wave visibility and early access to monetization rollouts as the platform expands.',
    accent: 'orange',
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

const socialInputClass = `w-full rounded-2xl border border-white/[0.08] bg-[#0c0d10] pl-11 pr-4 py-3.5 text-sm text-white outline-none ${clayInsetBox} placeholder:text-white/25 transition-all duration-200`;

export default function CreatorWaitlist() {
  const { user, isLoading: isAuthLoading, refreshSession } = useAuth();

  const [links, setLinks] = useState({
    instagram: '',
    youtube: '',
    twitter: '',
    other: '',
  });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appliedLocal, setAppliedLocal] = useState(false);
  const [reapplying, setReapplying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const filledLinks = Object.entries(links).filter(
    ([, url]) => url.trim().length > 0,
  );
  const filledLinksCount = filledLinks.length;
  const canSubmit = filledLinksCount >= 2;

  const verificationUrl = user?.username
    ? `https://zquab.com/verify/${encodeURIComponent(user.username)}`
    : '';

  const approvalStatus = appliedLocal
    ? 'pending'
    : user?.approval_status || 'none';

  const isRejected = approvalStatus === 'rejected' && !reapplying;
  const hasActiveApplication = Boolean(
    !isRejected &&
      !reapplying &&
      (appliedLocal ||
        (user &&
          (user.is_creator ||
            approvalStatus === 'pending' ||
            approvalStatus === 'approved'))),
  );

  const copyVerificationUrl = async () => {
    if (!verificationUrl) return;
    try {
      await navigator.clipboard.writeText(verificationUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setErrorMessage('Unable to copy the link. Please copy it manually.');
    }
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !user.username || !canSubmit || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await apiClient.post('/creators/apply', {
        social_links: filledLinks.map(([platform, url]) => ({
          platform: platform === 'twitter' ? 'x' : platform,
          url: url.trim(),
        })),
        category: 'other',
        headline: 'zQuab Creator',
      });

      setAppliedLocal(true);
      setReapplying(false);
      await refreshSession();
    } catch (err: unknown) {
      const apiErr = err as { status?: number; message?: string };
      if (apiErr?.status === 409) {
        setAppliedLocal(true);
        setReapplying(false);
        await refreshSession();
      } else {
        setErrorMessage(
          apiErr?.message ||
            'Could not submit your creator application right now. Please try again.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const renderEligibilityBanner = () => (
    <div
      className={`mb-5 flex items-start gap-2.5 rounded-2xl border border-[#F46B2C]/25 bg-[#1d1310] p-3.5 text-xs leading-5 text-white/70 ${clayInsetBox}`}
    >
      <Info size={15} className="mt-0.5 shrink-0 text-[#ff9b6d]" />
      <div>
        <span className="font-semibold text-white">
          For creators with an existing audience only.
        </span>{' '}
        Applications are reviewed based on active presence across at least two
        social platforms. Not a creator yet?{' '}
        <Link
          to="/join"
          className="font-semibold text-[#9ec5ff] underline-offset-2 hover:underline"
        >
          Join the regular waitlist instead
        </Link>
        .
      </div>
    </div>
  );

  const renderFormCardBody = () => {
    if (isAuthLoading) {
      return (
        <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 py-8 text-center">
          <Loader2 className="h-7 w-7 animate-spin text-[#2878F0]" />
          <p className="text-sm text-white/45">Checking your account...</p>
        </div>
      );
    }

    if (!user) {
      return (
        <div className="min-w-0">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#70A9FF]">
                CREATOR VERIFICATION
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                Sign in to apply early.
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/45">
                Log in with Google and reserve your @username first so we can
                verify your existing social profiles and audience.
              </p>
            </div>

            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2878F0]/30 bg-[#17253d] text-[#70A9FF] ${clayDarkBtn}`}
            >
              <Mic2 size={22} strokeWidth={1.8} />
            </div>
          </div>

          {renderEligibilityBanner()}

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
              <span>Link at least 2 active social profiles to verify ownership</span>
            </div>
          </div>

          <Link
            to="/login?next=/creators"
            className={`group mt-6 flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold ${clayOrangeBtn}`}
          >
            <LogIn size={17} />
            <span>Sign in to apply</span>
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      );
    }

    if (!user.username) {
      return (
        <div className="min-w-0">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#ff9b6d]">
                FINISH ONBOARDING
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                Claim your @username first.
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/45">
                Complete your profile setup before linking your social accounts
                for creator verification.
              </p>
            </div>

            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F46B2C]/30 bg-[#2b1a14] text-[#ff9b6d] ${clayDarkBtn}`}
            >
              <UserCheck size={22} strokeWidth={1.8} />
            </div>
          </div>

          {renderEligibilityBanner()}

          <Link
            to="/onboarding?next=/creators"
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

    if (isRejected) {
      return (
        <div className="min-w-0">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-red-400">
                APPLICATION NOT APPROVED
              </p>

              <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                We couldn&apos;t verify your creator eligibility yet.
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/50">
                Make sure your zQuab verification link is placed in the bio of
                each submitted social profile and that your accounts show an
                active audience, then re-submit—or join the standard waitlist.
              </p>
            </div>

            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-red-400/30 bg-[#2a1518] text-red-400 ${clayDarkBtn}`}
            >
              <AlertCircle size={23} strokeWidth={1.9} />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setReapplying(true)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold ${clayOrangeBtn}`}
            >
              <span>Update links &amp; re-apply</span>
              <ArrowRight size={15} />
            </button>

            <Link
              to="/join"
              className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold ${clayDarkBtn}`}
            >
              <span>User waitlist</span>
            </Link>
          </div>
        </div>
      );
    }

    if (hasActiveApplication) {
      const isApproved = approvalStatus === 'approved';

      return (
        <div className="min-w-0">
          <div className="mb-6 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-emerald-400">
                {isApproved ? 'APPROVED CREATOR' : 'VERIFICATION PENDING'}
              </p>

              <h2 className="mt-2.5 break-words text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
                {isApproved
                  ? `You're approved, @${user.username}!`
                  : `You've already applied, @${user.username}.`}
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/55">
                {isApproved
                  ? "Your creator status is verified. We'll email you the moment zQuab goes live — we're eager to have you on the platform!"
                  : "We've received your creator application and will email you when we go live. Keep your zQuab link in your social bios until review completes — eager to have you on zQuab!"}
              </p>
            </div>

            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-[#12261e] text-emerald-400 ${clayDarkBtn}`}
            >
              <CheckCircle2 size={23} strokeWidth={1.9} />
            </div>
          </div>

          <div
            className={`space-y-3 rounded-2xl border border-white/[0.08] bg-[#0c0d10] p-4 ${clayInsetBox}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-white/45">Reserved handle</span>
              <span className="truncate text-sm font-semibold text-white">
                @{user.username}
              </span>
            </div>

            {user.email && (
              <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
                <span className="text-xs text-white/45">Launch updates</span>
                <span className="truncate text-xs font-medium text-white/75">
                  {user.email}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
              <span className="text-xs text-white/45">Status</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold shadow-[inset_1px_1px_2px_rgba(255,255,255,0.08),2px_2px_6px_rgba(0,0,0,0.35)] ${
                  isApproved
                    ? 'border-emerald-400/35 bg-[#12261e] text-emerald-300'
                    : 'border-[#2878F0]/35 bg-[#162640] text-[#91BBFF]'
                }`}
              >
                <Clock size={12} />
                {isApproved ? 'Approved' : 'Pending Review'}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/join"
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold ${clayDarkBtn}`}
            >
              <span>Check user waitlist</span>
              <ArrowRight size={15} />
            </Link>

            <Link
              to="/about"
              className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold ${clayBlueBtn}`}
            >
              <span>About zQuab</span>
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div className="min-w-0">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#70A9FF]">
              PROTECT YOUR IDENTITY · @{user.username}
            </p>

            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-[1.85rem]">
              Link your profiles.
            </h2>

            <p className="mt-1.5 text-xs leading-5 text-white/50 sm:text-sm">
              Connect at least{' '}
              <strong className="text-white">two</strong> established social
              accounts below so we can verify your audience and ownership.
            </p>
          </div>

          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2878F0]/30 bg-[#17253d] text-[#70A9FF] ${clayDarkBtn}`}
          >
            <ShieldCheck size={22} strokeWidth={1.8} />
          </div>
        </div>

        {renderEligibilityBanner()}

        <div
          className={`mb-5 rounded-2xl border border-[#2878F0]/30 bg-[#0c0d10] p-3.5 ${clayInsetBox}`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-white/50">
                Your zQuab Profile Link
              </span>
              <span className="text-[11px] text-white/40">
                Add this to the bio of each account you submit
              </span>
            </div>

            <button
              type="button"
              onClick={copyVerificationUrl}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${clayBlueBtn}`}
            >
              {copied ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>

          <div className="break-all rounded-xl border border-white/[0.06] bg-[#151619] px-3 py-2 text-xs font-semibold text-[#70A9FF]">
            {verificationUrl}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
              <InstagramIcon
                className={`h-4 w-4 transition-colors duration-200 ${
                  links.instagram
                    ? 'text-[#E1306C]'
                    : 'text-white/35 group-focus-within:text-[#E1306C]'
                }`}
              />
            </div>
            <input
              type="url"
              value={links.instagram}
              onChange={(e) =>
                setLinks({ ...links, instagram: e.target.value })
              }
              placeholder="Instagram profile URL"
              className={`${socialInputClass} focus:border-[#E1306C]/60`}
            />
          </div>

          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
              <YoutubeIcon
                className={`h-4 w-4 transition-colors duration-200 ${
                  links.youtube
                    ? 'text-[#FF0000]'
                    : 'text-white/35 group-focus-within:text-[#FF0000]'
                }`}
              />
            </div>
            <input
              type="url"
              value={links.youtube}
              onChange={(e) => setLinks({ ...links, youtube: e.target.value })}
              placeholder="YouTube channel URL"
              className={`${socialInputClass} focus:border-[#FF0000]/60`}
            />
          </div>

          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
              <XBrandIcon active={Boolean(links.twitter)} />
            </div>
            <input
              type="url"
              value={links.twitter}
              onChange={(e) => setLinks({ ...links, twitter: e.target.value })}
              placeholder="X profile URL"
              className={`${socialInputClass} focus:border-white/35`}
            />
          </div>

          <div className="group relative">
            <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
              <GlobeIcon
                className={`h-4 w-4 transition-colors duration-200 ${
                  links.other
                    ? 'text-emerald-400'
                    : 'text-white/35 group-focus-within:text-emerald-400'
                }`}
              />
            </div>
            <input
              type="url"
              value={links.other}
              onChange={(e) => setLinks({ ...links, other: e.target.value })}
              placeholder="TikTok / Twitch / Other URL"
              className={`${socialInputClass} focus:border-emerald-400/60`}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !canSubmit}
            className={`mt-2 flex w-full items-center justify-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:translate-y-0 ${clayOrangeBtn}`}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                <span>Submitting application...</span>
              </>
            ) : canSubmit ? (
              <>
                <span>Submit creator application</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            ) : (
              <span>Link at least 2 profiles ({filledLinksCount}/2)</span>
            )}
          </button>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/25 bg-[#2a1518] p-3 text-sm leading-6 text-red-300"
            >
              {errorMessage}
            </p>
          )}

          <p className="text-center text-xs leading-5 text-white/35">
            You can remove the verification link from your bio once approved.
          </p>
        </form>
      </div>
    );
  };

  return (
    <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="Creator Waitlist | zQuab"
        description="Apply for the zQuab Founding Creator Programme. Reserved for creators with an established audience across two or more social platforms."
        path="/creators"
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
              Built for creators with an existing community elsewhere. Verify
              your profiles, get in early, and host live rooms and inner circles
              from day one.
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
                  Requires 2+ active social profiles
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border border-[#2878F0]/25 bg-[#152238] text-[#70A9FF] ${clayInsetBox}`}
                >
                  <Check size={14} />
                </span>
                <span className="text-sm text-white/65">
                  Verified creator badge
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

              <p className="text-xs text-white/40">
                Be part of the first wave of verified creators.
              </p>
            </motion.div>
          </div>

          {/* RIGHT: CREATOR FORM / STATUS */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="relative mx-auto w-full min-w-0 max-w-[510px]"
          >
            <div className="pointer-events-none absolute -inset-5 rounded-[2.8rem] bg-gradient-to-br from-[#2878F0]/[0.13] via-transparent to-[#F46B2C]/[0.12] blur-2xl" />

            <div
              id="creator-form"
              className={`relative min-w-0 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] p-6 sm:p-9 ${clayCardShadow}`}
            >
              <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(40,120,240,0.7)_35%,rgba(244,107,44,0.7)_65%,transparent)]" />

              {renderFormCardBody()}
            </div>

            <div className="pointer-events-none absolute -bottom-2 left-10 right-10 -z-10 h-8 rounded-full bg-black/50 blur-xl" />
          </motion.div>
        </section>

        {/* BENEFITS (UNCHANGED) */}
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
              We&apos;re building with established creators, not simply launching
              another feed and asking people to adapt.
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

        {/* MONETARY & EARNING CHANCES FOR CREATORS */}
        <section className="border-t border-white/[0.08] py-16 sm:py-20">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F46B2C]">
                CREATOR EARNINGS &amp; MONETIZATION
              </p>

              <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl">
                Better earning chances
                <span className="text-white/45"> than legacy streaming.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/45">
              We&apos;re designing creator monetization around fairer rewards
              and stronger upside—so showing up live feels worth your time.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {earningPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isBlue = pillar.accent === 'blue';
              const accent = isBlue ? BLUE : ORANGE;

              return (
                <motion.article
                  key={pillar.title}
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
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/45">
                    {pillar.description}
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

          <div
            className={`mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#151619] px-5 py-4 text-xs leading-6 text-white/55 sm:flex-row sm:items-center sm:px-6 sm:text-sm ${clayInsetBox}`}
          >
            <span>
              Exact monetization programs and payout mechanics are rolling out
              with launch—early founding creators get first-wave access when
              they go live.
            </span>
            <a
              href="#creator-form"
              className="shrink-0 font-semibold text-[#ff9b6d] hover:text-[#F46B2C]"
            >
              Apply for early access →
            </a>
          </div>
        </section>

        {/* CREATOR FAQ + JSON-LD */}
        <div className="border-t border-white/[0.08]">
          <PrelaunchFAQ
            items={CREATOR_FAQS}
            schemaId="zquab-creator-faq-schema"
          />
        </div>

        {/* BOTTOM CTA */}
        <section
          className={`relative mb-6 overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#151619] px-6 py-10 text-center sm:px-10 sm:py-12 ${clayCardShadow}`}
        >
          <div className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full bg-[#2878F0]/[0.10] blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#F46B2C]/[0.09] blur-[90px]" />

          <div className="relative z-10">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2878F0]">
              YOUR NEXT CHAPTER STARTS HERE
            </p>

            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">
              Have an audience ready to bring along?
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/45">
              Link at least two active profiles above to apply for verified
              creator access, or{' '}
              <Link
                to="/join"
                className="font-semibold text-[#9ec5ff] hover:underline"
              >
                join the standard user waitlist
              </Link>
              .
            </p>

            <a
              href="#creator-form"
              className={`group mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold ${clayOrangeBtn}`}
            >
              <span>{user ? 'Apply as creator' : 'Sign in to apply'}</span>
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