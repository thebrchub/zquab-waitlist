import { type FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import SEO from '../components/ui/SEO.tsx';

const TOPIC_OPTIONS = [
  'Creator & Partnerships',
  'Waitlist & Early Access',
  'Safety & Moderation',
  'General Feedback',
] as const;

const clayCard =
  'shadow-[10px_10px_22px_rgba(0,0,0,0.48),-4px_-4px_12px_rgba(255,255,255,0.03),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-2px_-2px_5px_rgba(0,0,0,0.35)]';

const clayInset =
  'shadow-[inset_4px_4px_9px_rgba(0,0,0,0.55),inset_-2px_-2px_6px_rgba(255,255,255,0.03)]';

const clayOrangeBtn =
  'bg-[#F46B2C] text-white border border-[#ff9a6d]/30 shadow-[6px_7px_13px_rgba(0,0,0,0.38),-2px_-2px_7px_rgba(255,255,255,0.04),inset_2px_2px_4px_rgba(255,255,255,0.24),inset_-2px_-2px_4px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff793f] active:translate-y-0 active:scale-[0.99]';

const fieldClass = `w-full rounded-2xl border border-white/[0.08] bg-[#0c0d10] px-4 py-3.5 text-sm text-white outline-none ${clayInset} placeholder:text-white/25 transition-all duration-200 focus:border-[#2878F0]/60`;

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
  }

  return (
    <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="Contact | zQuab"
        description="Get in touch with the zQuab team for creator partnerships, safety questions, feedback, or support."
        path="/contact"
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
        <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* LEFT INFO COLUMN */}
          <div className="min-w-0">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#2878F0]/25 bg-[#131d2e] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#91BBFF] shadow-[4px_4px_10px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.06)]">
              <MessageSquare size={14} className="text-[#70A9FF]" />
              <span>GET IN TOUCH</span>
            </div>

            <h1 className="text-[clamp(2.4rem,4.8vw,4.2rem)] font-semibold leading-[1.08] tracking-[-0.05em] text-white">
              Talk to the people{' '}
              <span className="text-[#F46B2C]">building zQuab.</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-8 text-white/55">
              Questions about early access, creator onboarding, safety, or
              collaborations? Drop a note and we will get back to you.
            </p>

            <div className="mt-8 space-y-4">
              <div
                className={`rounded-2xl border border-white/[0.08] bg-[#141518] p-5 ${clayCard}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[#2878F0]/30 bg-[#17253d] text-[#70A9FF] ${clayInset}`}
                  >
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-white/45">
                      Direct Email
                    </p>
                    <a
                      href="mailto:hello@zquab.com"
                      className="text-sm font-semibold text-white hover:text-[#70A9FF]"
                    >
                      hello@zquab.com
                    </a>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-2xl border border-white/[0.08] bg-[#141518] p-5 ${clayCard}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[#F46B2C]/30 bg-[#2b1a14] text-[#ff9b6d] ${clayInset}`}
                  >
                    <ShieldCheck size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-white/45">
                      Safety &amp; Privacy
                    </p>
                    <a
                      href="mailto:safety@zquab.com"
                      className="text-sm font-semibold text-white hover:text-[#ff9b6d]"
                    >
                      safety@zquab.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`min-w-0 rounded-[2rem] border border-white/[0.09] bg-[#151619] p-6 sm:p-9 ${clayCard}`}
          >
            {submitted ? (
              <div className="py-8 text-center">
                <div
                  className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-[#12261e] text-emerald-400 ${clayInset}`}
                >
                  <CheckCircle2 size={26} />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-white">
                  Message noted
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/55">
                  Thanks for reaching out about{' '}
                  <span className="font-semibold text-white">{topic}</span>.
                  You can also email{' '}
                  <a
                    href={`mailto:hello@zquab.com?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}`}
                    className="font-semibold text-[#70A9FF] underline"
                  >
                    hello@zquab.com
                  </a>{' '}
                  directly if you need a direct reply thread.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-white/[0.1] bg-[#1c1e24] px-5 py-3 text-sm font-semibold text-white shadow-[4px_4px_10px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.06)] transition hover:bg-[#23262d]"
                >
                  <span>Send another message</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[13px] font-medium text-white/75"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Optional"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-[13px] font-medium text-white/75"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={fieldClass}
                    />
                  </div>
                </div>

                {/* CUSTOM CLAYMORPHIC TOPIC DROPDOWN */}
                <div ref={dropdownRef}>
                  <label
                    id="contact-topic-label"
                    className="mb-2 block text-[13px] font-medium text-white/75"
                  >
                    Topic
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      aria-labelledby="contact-topic-label"
                      aria-haspopup="listbox"
                      aria-expanded={isDropdownOpen}
                      onClick={() => setIsDropdownOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between rounded-2xl border bg-[#0c0d10] px-4 py-3.5 text-left text-sm text-white transition-all focus:outline-none ${clayInset} ${
                        isDropdownOpen
                          ? 'border-[#2878F0]/60'
                          : 'border-white/[0.08] hover:border-white/15'
                      }`}
                    >
                      <span>{topic}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-white/45 transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180 text-[#70A9FF]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          role="listbox"
                          aria-labelledby="contact-topic-label"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#1a1c20] py-1.5 shadow-[10px_12px_24px_rgba(0,0,0,0.6),inset_1px_1px_2px_rgba(255,255,255,0.06)]"
                        >
                          {TOPIC_OPTIONS.map((option) => (
                            <button
                              key={option}
                              type="button"
                              role="option"
                              aria-selected={topic === option}
                              onClick={() => {
                                setTopic(option);
                                setIsDropdownOpen(false);
                              }}
                              className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-white/85 transition hover:bg-[#23262d] hover:text-white"
                            >
                              <span>{option}</span>
                              {topic === option && (
                                <Check className="h-4 w-4 text-[#70A9FF]" />
                              )}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-[13px] font-medium text-white/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What's on your mind?"
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className={`flex w-full items-center justify-center gap-2.5 rounded-2xl px-5 py-4 text-sm font-semibold ${clayOrangeBtn}`}
                >
                  <Send size={16} />
                  <span>Send message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}