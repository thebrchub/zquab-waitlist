import { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export interface FAQItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FAQItem[] = [
  {
    question: 'What is zQuab?',
    answer:
      'zQuab is a real-time social platform bringing together live presence rooms, creator-led stages, tight-knit community circles, and spontaneous 1-on-1 conversations in one place.',
  },
  {
    question: 'Is zQuab live right now?',
    answer:
      'zQuab is currently in pre-launch development. You can reserve your permanent @username now and join either the early-access member waitlist or the founding creator programme to be notified by email as soon as we go live.',
  },
  {
    question: 'What is the difference between the User Waitlist and Creator Waitlist?',
    answer:
      'The User Waitlist reserves your handle and early access to join rooms, follow creators, and start spontaneous chats at launch. The Founding Creator Programme is for creators who want early access to creator tools and a verified badge by linking at least two existing social profiles.',
  },
  {
    question: 'Why do I need to sign in and pick a @username before joining the waitlist?',
    answer:
      'Signing in with Google and claiming your permanent @username locks in your handle ahead of launch and links your waitlist spot or creator verification status directly to your account.',
  },
  {
    question: 'How does zQuab approach privacy and safety?',
    answer:
      'zQuab is built for adults (18+) with real-time, low-clutter rooms, creator identity verification to prevent impersonation, and clear reporting and blocking controls.',
  },
];

const CLAY_CARD =
  'shadow-[10px_10px_24px_rgba(0,0,0,0.45),-4px_-4px_12px_rgba(255,255,255,0.025),inset_1px_1px_2px_rgba(255,255,255,0.06),inset_-2px_-2px_5px_rgba(0,0,0,0.35)]';

const CLAY_INSET =
  'shadow-[inset_4px_4px_9px_rgba(0,0,0,0.5),inset_-2px_-2px_6px_rgba(255,255,255,0.025)]';

export default function PrelaunchFAQ({
  items = DEFAULT_FAQS,
  schemaId = 'zquab-home-faq-schema',
}: {
  items?: FAQItem[];
  schemaId?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = schemaId;
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [items, schemaId]);

  return (
    <section
      aria-labelledby="prelaunch-faq-heading"
      className="relative bg-transparent px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--card)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] shadow-[4px_4px_10px_rgba(0,0,0,0.35),inset_1px_1px_2px_rgba(255,255,255,0.06)]">
            <HelpCircle size={13} className="text-[#F46B2C]" />
            <span>Questions &amp; Answers</span>
          </div>

          <h2
            id="prelaunch-faq-heading"
            className="text-3xl font-black tracking-[-0.03em] text-[var(--text-main)] sm:text-4xl md:text-5xl"
          >
            Everything you need to know before launch.
          </h2>
        </div>

        <div
          className={`space-y-3 rounded-[2rem] border border-[var(--border-color)] bg-[var(--card)] p-4 sm:p-6 ${CLAY_CARD}`}
        >
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--background)] transition-colors ${CLAY_INSET}`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-semibold text-[var(--text-main)] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#F46B2C]' : ''
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-[var(--border-color)] px-5 pb-5 pt-3.5 text-sm leading-7 text-[var(--text-muted)] sm:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}