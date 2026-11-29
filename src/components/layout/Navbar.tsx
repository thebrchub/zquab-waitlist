import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, LogIn, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Creators', path: '/creators' },
  { label: 'About', path: '/about' },
];

const CLAY_SHADOW =
  'shadow-[4px_4px_10px_rgba(0,0,0,0.3),-2px_-2px_6px_rgba(255,255,255,0.03),inset_1px_1px_3px_rgba(255,255,255,0.1),inset_-1px_-1px_3px_rgba(0,0,0,0.2)]';

const CLAY_JOINED_SHADOW =
  'shadow-[4px_4px_10px_rgba(0,0,0,0.35),-2px_-2px_6px_rgba(255,255,255,0.03),inset_1px_1px_3px_rgba(52,211,153,0.22),inset_-2px_-2px_4px_rgba(0,0,0,0.3)]';

export default function Navbar() {
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const { user, isLoading } = useAuth();

  const hasJoinedWaitlist = Boolean(
    user &&
      (user.on_waitlist ||
        user.waitlist_joined ||
        user.is_creator ||
        (user.approval_status && user.approval_status !== 'none')),
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;

        if (
          currentScrollY > lastScrollY.current &&
          currentScrollY > 80
        ) {
          setIsVisible(false);
          setIsMenuOpen(false);
        } else {
          setIsVisible(true);
        }

        lastScrollY.current = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const loginTarget = `/login?next=${encodeURIComponent(
    location.pathname === '/login' ? '/join' : location.pathname,
  )}`;

  const waitlistTarget =
    user && !user.username ? '/onboarding?next=/join' : '/join';

  const navLinkClass = (path: string) =>
    `rounded-full px-5 py-2 text-sm font-bold transition-all duration-200 ${
      isActive(path)
        ? 'bg-[#F46B2C] text-white shadow-[inset_1px_1px_3px_rgba(255,255,255,0.15),inset_-1px_-1px_3px_rgba(0,0,0,0.15)]'
        : 'text-white/75 hover:bg-white/5 hover:text-white'
    }`;

  const mobileNavLinkClass = (path: string) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200 ${
      isActive(path)
        ? 'bg-[#F46B2C] text-white shadow-[inset_1px_1px_3px_rgba(255,255,255,0.15)]'
        : 'text-white/80 hover:bg-white/5 hover:text-white'
    }`;

  const renderDesktopActions = () => {
    if (isLoading) {
      return (
        <div className="h-10 w-32 animate-pulse rounded-full border border-white/[0.08] bg-[#151619]" />
      );
    }

    if (hasJoinedWaitlist) {
      return (
        <Link
          to="/join"
          className={`group flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#121a17] px-4 py-2.5 text-sm font-bold text-emerald-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/45 hover:bg-[#16221d] active:translate-y-0 active:scale-95 sm:px-5 ${CLAY_JOINED_SHADOW}`}
        >
          <CheckCircle2 size={16} className="text-emerald-400" />
          <span className="hidden sm:inline">Joined Waitlist</span>
          <span className="sm:hidden">Joined</span>
        </Link>
      );
    }

    return (
      <div className="flex items-center gap-2 sm:gap-2.5">
        {!user && (
          <Link
            to={loginTarget}
            className={`group flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#151619] px-3.5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:border-white/25 hover:bg-[#1b1c20] active:scale-95 sm:px-4 ${CLAY_SHADOW}`}
          >
            <LogIn size={15} className="text-[#F46B2C]" />
            <span>Log in</span>
          </Link>
        )}

        <Link
          to={waitlistTarget}
          className="group flex items-center gap-2 rounded-full bg-[#F46B2C] px-4 py-2.5 text-sm font-bold text-white shadow-[4px_4px_8px_rgba(0,0,0,0.25),-2px_-2px_6px_rgba(255,255,255,0.06),inset_2px_2px_4px_rgba(255,255,255,0.25),inset_-2px_-2px_4px_rgba(0,0,0,0.2)] transition-all duration-200 hover:bg-[#e85d20] active:scale-95 sm:px-5"
        >
          <span className="hidden sm:inline">Join Waitlist</span>
          <span className="sm:hidden">Join</span>
          <ArrowRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    );
  };

  const renderMobileActions = () => {
    if (isLoading) return null;

    if (hasJoinedWaitlist) {
      return (
        <Link
          to="/join"
          onClick={() => setIsMenuOpen(false)}
          className={`flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-[#121a17] px-3 py-3 text-sm font-bold text-emerald-300 transition hover:bg-[#16221d] active:scale-[0.98] ${CLAY_JOINED_SHADOW}`}
        >
          <CheckCircle2 size={16} className="text-emerald-400" />
          <span>Joined Waitlist</span>
        </Link>
      );
    }

    return (
      <div className="flex flex-col gap-2">
        {!user && (
          <Link
            to={loginTarget}
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#1b1c20] px-3 py-2.5 text-sm font-bold text-white shadow-[2px_3px_7px_rgba(0,0,0,0.2),inset_1px_1px_3px_rgba(255,255,255,0.1)] transition hover:bg-[#222429] active:scale-[0.98]"
          >
            <LogIn size={16} className="text-[#F46B2C]" />
            <span>Log in</span>
          </Link>
        )}

        <Link
          to={waitlistTarget}
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#F46B2C] px-3 py-3 text-sm font-bold text-white shadow-[2px_3px_7px_rgba(0,0,0,0.2),inset_1px_1px_3px_rgba(255,255,255,0.2)] transition hover:bg-[#e85d20] active:scale-[0.98]"
        >
          <span>Join Waitlist</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 bg-transparent transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="relative mx-auto w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="relative flex h-20 items-center justify-between sm:h-24">
          {/* LOGO */}
          <Link
            to="/"
            aria-label="Home"
            className="group z-10 flex items-center gap-3 py-2"
          >
            <img
              src="/logo1.webp"
              width="84"
              height="84"
              alt="zQuab Logo"
              className="h-10 w-auto object-contain transition-transform group-hover:scale-105 sm:h-14"
            />

            <span className="pr-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
              zQuab
            </span>
          </Link>

          {/* DESKTOP CENTER PILL */}
          <div
            className={`pointer-events-auto absolute left-1/2 z-10 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--card)] px-2 py-1.5 lg:flex ${CLAY_SHADOW}`}
          >
            {navItems.map((item, index) => (
              <Fragment key={item.path}>
                {index === 2 && (
                  <div className="mx-2 h-4 w-px bg-[var(--border-color)]" />
                )}

                <Link
                  to={item.path}
                  className={navLinkClass(item.path)}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </Fragment>
            ))}
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="z-20 flex items-center gap-2 sm:gap-3">
            {renderDesktopActions()}

            {/* MOBILE / TABLET CLAY MENU */}
            <div
              ref={menuRef}
              className="relative z-20 flex h-[48px] w-[48px] items-center sm:h-[54px] sm:w-[54px] lg:hidden"
            >
              <motion.div
                layout
                initial={false}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 30,
                }}
                className={`absolute right-0 top-0 z-50 flex flex-col items-center overflow-hidden border border-[var(--border-color)] bg-[var(--card)] ${CLAY_SHADOW} ${
                  isMenuOpen
                    ? 'w-56 rounded-[1.5rem]'
                    : 'w-[48px] rounded-full sm:w-[54px]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setIsMenuOpen((prev) => !prev)}
                  aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isMenuOpen}
                  className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center text-white/75 transition-colors hover:text-white sm:h-[54px] sm:w-[54px]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={isMenuOpen ? 'close' : 'menu'}
                      initial={{
                        opacity: 0,
                        rotate: -45,
                        scale: 0.7,
                      }}
                      animate={{
                        opacity: 1,
                        rotate: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        rotate: 45,
                        scale: 0.7,
                      }}
                      transition={{ duration: 0.15 }}
                    >
                      {isMenuOpen ? (
                        <X size={21} strokeWidth={2.5} />
                      ) : (
                        <Menu size={21} strokeWidth={2.5} />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </button>

                <AnimatePresence>
                  {isMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex w-full flex-col"
                    >
                      <div className="mb-1 flex w-full flex-col gap-1 px-2 pb-3">
                        <div className="mx-auto mb-1 h-px w-5 bg-[var(--border-color)] opacity-60" />

                        {navItems.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsMenuOpen(false)}
                            className={mobileNavLinkClass(item.path)}
                            aria-current={
                              isActive(item.path) ? 'page' : undefined
                            }
                          >
                            <span className="text-sm font-bold">
                              {item.label}
                            </span>
                          </Link>
                        ))}

                        <div className="my-1 h-px bg-[var(--border-color)] opacity-60" />

                        {renderMobileActions()}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}