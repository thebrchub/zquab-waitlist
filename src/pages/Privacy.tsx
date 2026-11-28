import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import SEO from '../components/ui/SEO';

const clayShadow =
  'shadow-[8px_8px_18px_rgba(0,0,0,0.42),-4px_-4px_12px_rgba(255,255,255,0.025),inset_1px_1px_2px_rgba(255,255,255,0.045)]';

export default function Privacy() {
  return (
    <main className="relative flex-1 overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="Privacy Policy | zQuab"
        description="How zQuab collects, uses, and protects your account and waitlist information during early access."
        path="/privacy"
      />

      {/* FIXED BACKGROUND ATMOSPHERE (matches About.tsx) */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-[30rem] right-[-12rem] h-[48rem] w-[48rem] rounded-full bg-[#2878F0]/[0.12] blur-[160px]" />
        <div className="absolute -top-[20rem] left-[-20rem] h-[38rem] w-[38rem] rounded-full bg-[#F46B2C]/[0.07] blur-[160px]" />
        <div className="absolute bottom-[-15rem] right-[8%] h-[30rem] w-[30rem] rounded-full bg-[#2878F0]/[0.055] blur-[150px]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#ffffff_0.65px,transparent_0.65px)] [background-size:30px_30px]" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 pb-4 pt-32 sm:px-8 sm:pt-36 lg:pt-40">
        {/* HERO HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#2878F0]/25 bg-[#2878F0]/[0.09] px-4 py-2 shadow-[inset_1px_1px_3px_rgba(255,255,255,0.05),2px_3px_8px_rgba(0,0,0,0.25)]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#2878F0]/30 bg-[#2878F0]/15 text-[#70A9FF]">
              <ShieldCheck size={13} />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.13em] text-[#91BBFF] sm:text-xs">
              PRIVACY &amp; DATA PROTECTION
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            Privacy <span className="text-[#F46B2C]">Policy</span>
          </h1>

          <p className="mt-4 text-sm font-medium text-white/45">
            Last Updated: November 25, 2026
          </p>
        </motion.div>

        {/* CLAY DOCUMENT SHELL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className={`relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#151619] p-6 sm:p-10 md:p-12 ${clayShadow}`}
        >
          {/* Top tapered gradient accent */}
          <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(40,120,240,0.7)_35%,rgba(244,107,44,0.7)_65%,transparent)]" />

          <div className="space-y-10 text-sm leading-relaxed text-white/60 sm:text-base sm:leading-7">
            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                1. Introduction
              </h2>
              <p>
                At zQuab, we respect your privacy and collect only what is
                needed to reserve your early-access account and manage our
                waitlist. This Privacy Policy explains what information we
                collect, how we use it, and your rights regarding your data.
              </p>
              <p>
                By signing in, completing onboarding, or joining a zQuab
                waitlist, you agree to the practices described in this Policy.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 2 */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                2. Information We Collect
              </h2>

              <div className="space-y-2">
                <h3 className="font-semibold text-white">
                  Information from Sign-In &amp; Onboarding
                </h3>
                <p>
                  When you sign in with Google and set up your zQuab identity,
                  we collect:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    Account identifiers and email address provided by your
                    authentication provider.
                  </li>
                  <li>
                    Your chosen{' '}
                    <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs text-white/85">
                      @username
                    </code>{' '}
                    and generated or selected profile avatar.
                  </li>
                  <li>
                    Optional profile details you choose to provide, such as age,
                    gender, country, and short bio.
                  </li>
                  <li>
                    Waitlist selections (User Waitlist and/or Founding Creator
                    Waitlist) and any social profile links you submit for
                    creator review.
                  </li>
                </ul>
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="font-semibold text-white">
                  Automatically Collected Technical Information
                </h3>
                <p>
                  To secure our APIs, prevent spam signups, and pre-fill your
                  country during onboarding, we process limited technical data
                  including:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>IP address and approximate country/region.</li>
                  <li>Browser type, device type, and operating system.</li>
                  <li>Request timestamps and session authentication logs.</li>
                </ul>
              </div>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                3. How We Use Your Information
              </h2>
              <p>We use your information strictly to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Create and authenticate your zQuab account and reserve your
                  chosen username.
                </li>
                <li>
                  Track your User Waitlist status and evaluate Founding Creator
                  applications.
                </li>
                <li>
                  Send you essential early-access invitations and launch
                  updates (no third-party marketing spam).
                </li>
                <li>
                  Prevent automated bot signups, abuse, and duplicate account
                  hoarding.
                </li>
                <li>Maintain, secure, and improve our infrastructure.</li>
              </ul>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                4. Cookies &amp; Browser Storage
              </h2>
              <p>
                zQuab uses secure cookies and local browser storage strictly for
                essential functionality:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-white">Session Cookies:</strong>{' '}
                  Keeping you signed in across visits so you can view your
                  waitlist status.
                </li>
                <li>
                  <strong className="text-white">Onboarding State:</strong>{' '}
                  Remembering that you completed profile setup during your
                  session.
                </li>
                <li>
                  <strong className="text-white">Security:</strong> Protecting
                  authenticated requests between{' '}
                  <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs text-white/85">
                    zquab.com
                  </code>{' '}
                  and our API servers.
                </li>
              </ul>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                5. Sharing &amp; Third-Party Services
              </h2>
              <p>
                <strong className="text-white">
                  We do not sell or rent your personal information.
                </strong>
              </p>
              <p>
                We only share data with trusted infrastructure providers
                necessary to run the waitlist (such as cloud hosting, Google
                authentication, and IP-based country lookup) or when required by
                applicable law, court order, or to protect platform security.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                6. Data Retention
              </h2>
              <p>
                We retain your account and waitlist registration data so your
                username and early-access spot remain reserved for launch. If
                you request account deletion before launch, we will remove your
                profile and waitlist entry within a reasonable timeframe.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                7. Security
              </h2>
              <p>
                We use HTTPS encryption, secure cross-origin session controls,
                and restricted database access to protect your information.
                While no online system is 100% immune to risk, we continuously
                monitor and harden our infrastructure.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                8. Children&apos;s Privacy
              </h2>
              <p>
                zQuab is intended exclusively for users aged 18 and older. We do
                not knowingly collect personal information from anyone under 18.
                If we learn that an underage user has registered, we will
                promptly delete the account.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                9. International Data Transfers
              </h2>
              <p>
                zQuab is accessible globally. By using our Services, you
                acknowledge that your information may be processed and stored on
                servers located outside your country of residence.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                10. Your Rights &amp; Account Deletion
              </h2>
              <p>
                Depending on your location, you may request access to,
                correction of, or deletion of your account and waitlist data at
                any time by emailing us from your registered email address.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 11 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                11. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy as we roll out new features
                ahead of and after launch. Any updates will be reflected by the
                &ldquo;Last Updated&rdquo; date at the top of this page.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 12 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                12. Contact
              </h2>
              <p>
                For privacy questions, data access requests, or deletion
                requests, reach out to us at:
              </p>
              <ul className="space-y-1.5 pl-1">
                <li>
                  <strong className="text-white">Privacy &amp; Legal:</strong>{' '}
                  <a
                    href="mailto:legal@zquab.com"
                    className="text-[#70A9FF] underline hover:text-white"
                  >
                    legal@zquab.com
                  </a>
                </li>
                <li>
                  <strong className="text-white">General Support:</strong>{' '}
                  <a
                    href="mailto:support@zquab.com"
                    className="text-[#70A9FF] underline hover:text-white"
                  >
                    support@zquab.com
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </motion.div>
      </div>
    </main>
  );
}