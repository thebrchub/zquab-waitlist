import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, ShieldCheck } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../api/client';
import SEO from '../components/ui/SEO';

const GOOGLE_CLIENT_ID =
  '1024944888869-9356nb9mq73ki2u2tch6ebtaoic7q3bg.apps.googleusercontent.com';

const clayShadow =
  'shadow-[10px_10px_22px_rgba(0,0,0,0.48),-4px_-4px_12px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-2px_-2px_5px_rgba(0,0,0,0.35)]';

const clayInset =
  'shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55),inset_-2px_-2px_6px_rgba(255,255,255,0.03)]';

function LoginCard() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, isLoading, refreshSession } = useAuth();

  // Only allow in-app redirect paths
  const nextParam = searchParams.get('next') || '';
  const nextPath =
    nextParam.startsWith('/') &&
    !nextParam.startsWith('//') &&
    !nextParam.startsWith('/\\')
      ? nextParam
      : '';

  // If already logged in, route straight to onboarding or the target waitlist
  useEffect(() => {
    if (isLoading || !user) return;
    if (!user.username) {
      navigate(
        nextPath
          ? `/onboarding?next=${encodeURIComponent(nextPath)}`
          : '/onboarding',
        { replace: true },
      );
    } else {
      navigate(nextPath || '/join', { replace: true });
    }
  }, [user, isLoading, navigate, nextPath]);

  const handleGoogleSuccess = async (credentialResponse: {
    credential?: string;
  }) => {
    if (!credentialResponse.credential) {
      setError('Google sign-in did not return a credential. Please try again.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await apiClient.post('/auth/google', {
        google_id_token: credentialResponse.credential,
      });

      await refreshSession();
    } catch (err: unknown) {
      console.error('Google auth failed:', err);
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to sign in. Please try again.',
      );
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full min-w-0 max-w-[460px]"
    >
      {/* Ambient card glow */}
      <div className="pointer-events-none absolute -inset-5 rounded-[2.8rem] bg-gradient-to-br from-[#2878F0]/[0.13] via-transparent to-[#F46B2C]/[0.11] blur-2xl" />

      <div
        className={`relative min-w-0 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] px-6 py-9 text-center sm:px-10 sm:py-11 ${clayShadow}`}
      >
        {/* Top tapered gradient accent */}
        <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(40,120,240,0.7)_35%,rgba(244,107,44,0.7)_65%,transparent)]" />

        {/* Solid clay status badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2878F0]/30 bg-[#131d2e] px-3.5 py-1.5 shadow-[4px_4px_10px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.07)]">
   
          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#91BBFF]">
            EARLY ACCESS
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-[2rem]">
          Sign in to{' '}
          <span className="text-[#F46B2C]">zQuab</span>
        </h1>

        <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/50">
          Reserve your handle, complete your profile, and join the user or
          creator waitlist.
        </p>

        {/* Google Sign-In Container */}
        <div className="mt-8 flex flex-col items-center">
          <div
            className={`flex min-h-[52px] w-full max-w-[320px] items-center justify-center rounded-full border border-white/[0.08] bg-[#0c0d10] p-1.5 transition-transform duration-200 active:scale-[0.98] [&>div]:w-full [&_iframe]:!w-full ${clayInset}`}
          >
            {isSubmitting || isLoading ? (
              <div className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-white/60">
                <Loader2 className="h-4 w-4 animate-spin text-[#2878F0]" />
                <span>Connecting...</span>
              </div>
            ) : (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError('Google sign-in was cancelled or failed.')}
                useOneTap
                theme="filled_black"
                shape="pill"
                size="large"
              />
            )}
          </div>

          {error && (
            <p
              role="alert"
              className="mt-4 w-full max-w-[320px] rounded-xl border border-red-500/30 bg-[#2a1518] px-3.5 py-2.5 text-xs font-medium text-red-300"
            >
              {error}
            </p>
          )}
        </div>

        {/* Trust note */}
        <div className="mt-7 flex items-center justify-center gap-2 text-xs text-white/40">
          <ShieldCheck size={14} className="text-[#70A9FF]" />
          <span>No spam. Used only to reserve your spot.</span>
        </div>

        <p className="mt-6 border-t border-white/[0.07] pt-5 text-xs leading-relaxed text-white/40">
          By continuing, you confirm you are 18+ and agree to our{' '}
          <Link to="/terms" className="text-white/65 underline hover:text-white">
            Terms
          </Link>{' '}
          and{' '}
          <Link to="/privacy" className="text-white/65 underline hover:text-white">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      {/* Card depth shadow */}
      <div className="pointer-events-none absolute -bottom-2 left-10 right-10 -z-10 h-8 rounded-full bg-black/50 blur-xl" />
    </motion.div>
  );
}

export default function LoginPage() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
        <SEO
          title="Log In | zQuab"
          description="Sign in to zQuab to reserve your username and join the early access waitlist."
          path="/login"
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

        {/* CONTENT */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 pb-4 pt-24 sm:px-8 lg:px-12">
          <div className="mb-6 flex justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-white/45 transition hover:text-white"
            >
              <ArrowLeft size={14} />
              Back to home
            </Link>
          </div>

          <LoginCard />
        </div>
      </main>
    </GoogleOAuthProvider>
  );
}