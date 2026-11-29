import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Loader2,
  ChevronDown,
  Check,
  MapPin,
  Lock,
  User,
  RefreshCw,
  X,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usersApi } from '../api/users';
import { useAuth } from '../context/AuthContext';
import { ALL_COUNTRIES } from '../constants/countries';
import {
  createZAvatarURL,
  MAX_AVATAR_URL_LENGTH,
  MAX_USERNAME_LENGTH,
} from '../utils/avatar';
import SEO from '../components/ui/SEO';

const GENDER_OPTIONS = ['Prefer not to say', 'Male', 'Female', 'Other'];

const clayCardShadow =
  'shadow-[10px_10px_22px_rgba(0,0,0,0.48),-4px_-4px_12px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-2px_-2px_5px_rgba(0,0,0,0.35)]';

const recessedInputBase =
  'w-full rounded-2xl border bg-[#0c0d10] text-sm text-white outline-none shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55),inset_-2px_-2px_6px_rgba(255,255,255,0.03)] placeholder:text-white/25 transition-all duration-200';

const clayOrangeBtn =
  'bg-[#F46B2C] text-white border border-[#ff9a6d]/30 shadow-[6px_7px_13px_rgba(0,0,0,0.38),-2px_-2px_7px_rgba(255,255,255,0.04),inset_2px_2px_4px_rgba(255,255,255,0.24),inset_-2px_-2px_4px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] active:translate-y-0 active:scale-[0.99]';

export default function OnboardingPage() {
  const { user, isLoading: isAuthLoading, refreshSession } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const nextParam = searchParams.get('next') || '';
  const nextPath =
    nextParam.startsWith('/') &&
    !nextParam.startsWith('//') &&
    !nextParam.startsWith('/\\')
      ? nextParam
      : '/join';

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPolling, setIsPolling] = useState(false);

  const [username, setUsername] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Prefer not to say');
  const [bio, setBio] = useState('');

  const [country, setCountry] = useState('Detecting...');
  const [isCountryLocked, setIsCountryLocked] = useState(false);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [zAvatarRequested, setZAvatarRequested] = useState(false);
  const [avatarVariant, setAvatarVariant] = useState(0);

  const [usernameStatus, setUsernameStatus] = useState<
    'idle' | 'checking' | 'available' | 'taken'
  >('idle');
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Guard unauthenticated visitors (preserving ?next=) or users who already completed onboarding
  useEffect(() => {
    if (isAuthLoading || isPolling) return;
    if (!user) {
      navigate(`/login?next=${encodeURIComponent(nextPath)}`, {
        replace: true,
      });
    } else if (user.username) {
      navigate(nextPath, { replace: true });
    }
  }, [user, isAuthLoading, isPolling, navigate, nextPath]);

  const avatarPreview = useMemo(() => {
    if (!username || gender === 'Prefer not to say' || !zAvatarRequested) return null;
    return createZAvatarURL(username, avatarVariant);
  }, [username, gender, zAvatarRequested, avatarVariant]);

  useEffect(() => {
    if (!username || username.length < 3) return;

    const debounceTimer = window.setTimeout(async () => {
      try {
        await usersApi.checkUsername(username);
        setUsernameStatus('available');
      } catch {
        setUsernameStatus('taken');
        setUsernameError('This username is already taken.');
      }
    }, 500);

    return () => window.clearTimeout(debounceTimer);
  }, [username]);

  const handleUsernameChange = (value: string) => {
    const nextUsername = value.toLowerCase().replace(/[^a-z0-9_]/g, '');
    setUsername(nextUsername);

    if (!nextUsername) {
      setUsernameStatus('idle');
      setUsernameError(null);
    } else if (nextUsername.length < 3) {
      setUsernameStatus('idle');
      setUsernameError('Username must be at least 3 characters.');
    } else {
      setUsernameStatus('checking');
      setUsernameError(null);
      setSubmitError(null);
    }
  };

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const res = await fetch('https://ipapi.co/json/');
        const data = await res.json();
        if (data.country) {
          setCountry(data.country);
          setIsCountryLocked(true);
        } else {
          setCountry('');
          setIsCountryLocked(false);
        }
      } catch (err) {
        console.warn('IP Geolocation failed, falling back to manual selection.', err);
        setCountry('');
        setIsCountryLocked(false);
      }
    };
    fetchCountry();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Poll until `user.username` reflects on session, then continue to target waitlist
  useEffect(() => {
    if (!isPolling) return;

    if (user?.username) {
      navigate(nextPath, { replace: true });
      return;
    }

    const interval = window.setInterval(() => {
      refreshSession();
    }, 2000);

    return () => window.clearInterval(interval);
  }, [isPolling, user?.username, navigate, nextPath, refreshSession]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (username.length > MAX_USERNAME_LENGTH) {
      setSubmitError(`Username must be ${MAX_USERNAME_LENGTH} characters or fewer.`);
      return;
    }

    if (age.trim()) {
      const parsedAge = Number(age);
      if (Number.isNaN(parsedAge) || parsedAge < 18) {
        setSubmitError('You must be at least 18 years old to join zQuab.');
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const payload: Record<string, string> = {
        username,
        name: username,
      };

      if (zAvatarRequested && gender !== 'Prefer not to say') {
        const avatarUrl = createZAvatarURL(username, avatarVariant);
        if (avatarUrl.length > MAX_AVATAR_URL_LENGTH) {
          setSubmitError(`Avatar URL must be ${MAX_AVATAR_URL_LENGTH} characters or fewer.`);
          setIsSubmitting(false);
          return;
        }
        payload.avatar_url = avatarUrl;
      }

      if (bio.trim()) payload.bio = bio.trim();
      if (age.trim()) payload.age = age.trim();
      if (country && country !== 'Detecting...') payload.country = country;
      payload.gender = gender === 'Prefer not to say' ? 'Any' : gender;

      await usersApi.updateMePartial(payload);

      sessionStorage.setItem('zquab_onboarding_done', 'true');
      sessionStorage.setItem('zquab_show_welcome', 'true');

      setIsPolling(true);
    } catch (error: unknown) {
      console.error(error);
      setIsSubmitting(false);
      setIsPolling(false);

      const status =
        typeof error === 'object' && error !== null
          ? ('status' in error ? error.status : undefined)
          : undefined;
      const responseStatus =
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof error.response === 'object' &&
        error.response !== null &&
        'status' in error.response
          ? error.response.status
          : undefined;
      const responseError =
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof error.response === 'object' &&
        error.response !== null &&
        'data' in error.response &&
        typeof error.response.data === 'object' &&
        error.response.data !== null &&
        'error' in error.response.data &&
        typeof error.response.data.error === 'string'
          ? error.response.data.error
          : undefined;
      const resolvedStatus = status ?? responseStatus;
      if (resolvedStatus === 409) {
        setSubmitError(
          'That username is already taken, or your profile is already permanently set up.',
        );
        setUsernameStatus('taken');
      } else {
        setSubmitError(
          (error instanceof Error ? error.message : undefined) ||
            responseError ||
            'Failed to save profile. Please try again.',
        );
      }
    }
  };

  const usernameBorderClass =
    usernameStatus === 'taken'
      ? 'border-red-500/60 focus:border-red-500'
      : usernameStatus === 'available'
        ? 'border-emerald-500/60 focus:border-emerald-500'
        : 'border-white/[0.08] focus:border-[#2878F0]/60 focus:shadow-[inset_3px_3px_7px_rgba(0,0,0,0.45),0_0_0_3px_rgba(40,120,240,0.1)]';

  return (
    <>
      <SEO
        title="Complete Your Profile | zQuab"
        description="Claim your @username and set up your zQuab profile before joining the waitlist."
        path="/onboarding"
      />

      {/* Solid claymorphic loading overlay (no glassmorphism) */}
      <AnimatePresence>
        {isSubmitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#090a0c] px-4 text-center"
          >
            <div className="relative mb-6 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-[#2878F0]/35 bg-[#151619] shadow-[8px_8px_18px_rgba(0,0,0,0.5),inset_1px_1px_2px_rgba(255,255,255,0.06)]">
              <Loader2 className="relative z-10 h-9 w-9 animate-spin text-[#70A9FF]" />
            </div>
            <motion.h2
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.08 }}
              className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl"
            >
              Claiming your handle...
            </motion.h2>
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.16 }}
              className="mt-2.5 text-sm text-white/50"
            >
              Saving your profile so you can jump right into the waitlist.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] px-4 text-white selection:bg-[#2878F0]/30 sm:px-6">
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

        <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col pb-4 pt-28 sm:pt-32">
          {/* HEADER */}
          <div className="mb-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#2878F0]/30 bg-[#131d2e] px-4 py-1.5 shadow-[4px_4px_10px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.07)]"
            >
             
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#91BBFF]">
                STEP 1 OF 2 · IDENTITY SETUP
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl"
            >
              Claim your{' '}
              <span className="text-[#F46B2C]">zQuab</span> identity
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="mx-auto mt-2.5 max-w-md text-sm text-white/50"
            >
              Pick your username first—then choose the waitlist you want to join.
            </motion.p>
          </div>

          {/* CLAY FORM CARD */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            onSubmit={handleSubmit}
            className={`relative min-w-0 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] p-6 sm:p-8 ${clayCardShadow} space-y-6`}
          >
            <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(40,120,240,0.7)_35%,rgba(244,107,44,0.7)_65%,transparent)]" />

            <AnimatePresence>
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-[#2a1518] p-4">
                    <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-400" />
                    <p className="text-sm font-medium leading-snug text-red-300">
                      {submitError}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* AVATAR PICKER */}
            <div className="flex flex-col items-center justify-center pt-1">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-white/[0.09] bg-[#0c0d10] shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55)] transition-all duration-300 sm:h-28 sm:w-28">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Generated zAvatar"
                    className="h-full w-full scale-110 object-cover"
                  />
                ) : (
                  <User className="h-11 w-11 text-white/30" />
                )}
              </div>

              <div className="mt-3.5 flex h-9 items-center justify-center">
                {gender === 'Prefer not to say' ? (
                  <span className="text-xs font-medium text-white/40">
                    Select gender to generate an avatar
                  </span>
                ) : !zAvatarRequested ? (
                  <button
                    aria-label="Generate zAvatar"
                    type="button"
                    onClick={() => {
                      setZAvatarRequested(true);
                      setAvatarVariant(0);
                    }}
                    disabled={!username || usernameStatus === 'taken'}
                    className="rounded-full border border-[#2878F0]/35 bg-[#182842] px-4 py-2 text-xs font-semibold text-[#9ec5ff] shadow-[4px_4px_10px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.1)] transition hover:bg-[#2878F0] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Generate zAvatar
                  </button>
                ) : (
                  <div className="flex items-center gap-5">
                    <button
                      aria-label="Reroll"
                      type="button"
                      onClick={() => setAvatarVariant((v) => v + 1)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#70A9FF] transition hover:text-white"
                    >
                      <RefreshCw className="h-3.5 w-3.5" /> Reroll
                    </button>
                    <button
                      aria-label="Remove Avatar"
                      type="button"
                      onClick={() => {
                        setZAvatarRequested(false);
                        setAvatarVariant(0);
                      }}
                      className="text-xs font-semibold text-white/45 transition hover:text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* USERNAME */}
            <div className="space-y-1.5">
              <label className="ml-1 block text-[13px] font-medium text-white/75">
                Username <span className="text-[#F46B2C]">*</span>
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <span className="font-semibold text-white/40">@</span>
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => handleUsernameChange(e.target.value)}
                  placeholder="shadow_ninja"
                  className={`${recessedInputBase} py-3.5 pl-9 pr-11 ${usernameBorderClass}`}
                  required
                  maxLength={MAX_USERNAME_LENGTH}
                />
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                  {usernameStatus === 'checking' && (
                    <Loader2 className="h-4 w-4 animate-spin text-[#70A9FF]" />
                  )}
                  {usernameStatus === 'available' && (
                    <Check className="h-4 w-4 text-emerald-400" />
                  )}
                  {usernameStatus === 'taken' && (
                    <X className="h-4 w-4 text-red-400" />
                  )}
                </div>
              </div>

              <div className="ml-1 mt-1.5 min-h-[1rem]">
                {usernameError ? (
                  <p className="text-xs font-medium text-red-400">{usernameError}</p>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 text-[#ff9b6d]" />
                    <p className="text-xs text-[#ff9b6d]/85">
                      Choose carefully—your username is permanent.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* AGE & GENDER */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="ml-1 block text-[13px] font-medium text-white/75">
                  Age <span className="text-white/30">(18+ · Optional)</span>
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 21"
                  min="18"
                  max="120"
                  className={`${recessedInputBase} border-white/[0.08] px-4 py-3.5 focus:border-[#2878F0]/60`}
                />
              </div>

              <div className="space-y-1.5" ref={dropdownRef}>
                <label className="ml-1 block text-[13px] font-medium text-white/75">
                  Gender
                </label>
                <div className="relative">
                  <button
                    aria-label="Dropdown"
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`flex w-full items-center justify-between rounded-2xl border bg-[#0c0d10] px-4 py-3.5 text-left text-sm text-white shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55),inset_-2px_-2px_6px_rgba(255,255,255,0.03)] transition-all focus:outline-none ${
                      isDropdownOpen
                        ? 'border-[#2878F0]/60'
                        : 'border-white/[0.08] hover:border-white/15'
                    }`}
                  >
                    <span>{gender}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-white/45 transition-transform duration-200 ${
                        isDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#1a1c20] py-1 shadow-2xl"
                      >
                        {GENDER_OPTIONS.map((option) => (
                          <button
                            aria-label="Gender"
                            key={option}
                            type="button"
                            onClick={() => {
                              setGender(option);
                              setIsDropdownOpen(false);
                            }}
                            className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-white/85 transition hover:bg-[#23262d] hover:text-white"
                          >
                            {option}
                            {gender === option && (
                              <Check className="h-4 w-4 text-[#70A9FF]" />
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* COUNTRY */}
            <div className="space-y-1.5">
              <label className="ml-1 flex justify-between text-[13px] font-medium text-white/75">
                <span>Country</span>
                {isCountryLocked && (
                  <span className="flex items-center gap-1 text-xs text-[#70A9FF]">
                    <Check className="h-3 w-3" /> Auto-detected
                  </span>
                )}
              </label>

              {isCountryLocked ? (
                <div className="flex w-full cursor-not-allowed items-center justify-between rounded-2xl border border-white/[0.06] bg-[#0c0d10] px-4 py-3.5 text-sm opacity-80 shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55)]">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#70A9FF]" />
                    <span className="font-medium text-white">{country}</span>
                  </div>
                  <Lock className="h-4 w-4 text-white/35" />
                </div>
              ) : (
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={`${recessedInputBase} cursor-pointer appearance-none border-white/[0.08] px-4 py-3.5 focus:border-[#2878F0]/60`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239CA3AF'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                    backgroundPosition: 'right 1rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.15em 1.15em',
                  }}
                >
                  <option value="" disabled className="bg-[#151619] text-white/50">
                    Select country
                  </option>
                  {ALL_COUNTRIES.map((c) => (
                    <option key={c} value={c} className="bg-[#151619] text-white">
                      {c}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* BIO */}
            <div className="space-y-1.5">
              <div className="ml-1 flex items-baseline justify-between">
                <label className="text-[13px] font-medium text-white/75">
                  Bio <span className="text-white/30">(Optional)</span>
                </label>
                <span className="text-xs text-white/35">{bio.length}/160</span>
              </div>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="A short intro about yourself..."
                rows={3}
                className={`${recessedInputBase} resize-none border-white/[0.08] px-4 py-3.5 focus:border-[#2878F0]/60`}
                maxLength={160}
              />
            </div>

            {/* SUBMIT */}
            <button
              aria-label="Complete Setup"
              type="submit"
              disabled={
                isSubmitting ||
                !username ||
                usernameStatus === 'checking' ||
                usernameStatus === 'taken'
              }
              className={`group mt-2 flex w-full items-center justify-center gap-2.5 rounded-2xl px-5 py-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none disabled:hover:translate-y-0 ${clayOrangeBtn}`}
            >
              <span>Continue to waitlist</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
          </motion.form>
        </div>
      </main>
    </>
  );
}