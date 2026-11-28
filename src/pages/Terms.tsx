import { motion } from 'framer-motion';
import { FileText} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';

const clayShadow =
  'shadow-[8px_8px_18px_rgba(0,0,0,0.42),-4px_-4px_12px_rgba(255,255,255,0.025),inset_1px_1px_2px_rgba(255,255,255,0.045)]';

export default function Terms() {
  return (
    <main className="relative flex flex-1 flex-col overflow-x-clip bg-[#090a0c] text-white selection:bg-[#2878F0]/30">
      <SEO
        title="Terms of Service | zQuab"
        description="Terms of Service governing early access, account reservation, and waitlist registration on zQuab."
        path="/terms"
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
              <FileText size={13} />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.13em] text-[#91BBFF] sm:text-xs">
              LEGAL · WAITLIST &amp; EARLY ACCESS
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">
            Terms of <span className="text-[#F46B2C]">Service</span>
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
            {/* Introduction */}
            <section className="space-y-4">
              <p>
                Welcome to zQuab. These Terms of Service (&ldquo;Terms&rdquo;)
                govern your access to and use of the zQuab website, account
                registration, username reservation, and our User and Creator
                waitlists (collectively, the &ldquo;Services&rdquo;).
              </p>
              <p>
                By signing in, creating a profile, or joining a waitlist on
                zQuab, you agree to be bound by these Terms. If you do not
                agree, please do not use the Services.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                1. Eligibility
              </h2>
              <p>
                You must be at least 18 years old, or the minimum legal age
                required in your jurisdiction, to create an account or join the
                zQuab waitlist. By using zQuab, you represent and warrant that
                you meet this age requirement and have the legal capacity to
                enter into these Terms.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                2. Account Registration &amp; Username Reservation
              </h2>
              <p>
                To join the zQuab waitlist, you must authenticate using a valid
                supported third-party sign-in provider (such as Google) and
                complete profile onboarding, including selecting a unique{' '}
                <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs text-white/85">
                  @username
                </code>
                .
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Usernames are claimed on a first-come, first-served basis and
                  are permanent once set during onboarding.
                </li>
                <li>
                  We reserve the right to reclaim or reassign usernames that
                  impersonate others, infringe trademarks, contain offensive
                  language, or are registered in bad faith.
                </li>
                <li>
                  You are responsible for maintaining the security of your
                  authenticated account and all activity under it.
                </li>
              </ul>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                3. User &amp; Creator Waitlists
              </h2>
              <p>
                Joining the User Waitlist or submitting an application for the
                Founding Creator Waitlist registers your interest for early
                access to zQuab.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Waitlist registration does not guarantee immediate access,
                  creator approval, or a specific launch date.
                </li>
                <li>
                  Creator waitlist submissions are reviewed by our team based on
                  the profile details and social links you provide.
                </li>
                <li>
                  We may roll out early access in waves, prioritize certain
                  regions or creator categories, or close waitlist registration
                  at any time.
                </li>
              </ul>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                4. Acceptable Use
              </h2>
              <p>
                You agree to use zQuab responsibly and lawfully. You must not:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Create multiple accounts or use automated bots or scripts to
                  hoard usernames or inflate waitlist signups.
                </li>
                <li>
                  Impersonate any person, creator, brand, or entity, or submit
                  false social links on a creator application.
                </li>
                <li>
                  Use offensive, harassing, discriminatory, or sexually
                  explicit language in your username or profile bio.
                </li>
                <li>
                  Attempt to bypass authentication, probe API endpoints, or
                  exploit platform vulnerabilities.
                </li>
                <li>
                  Scrape, harvest, or collect data from the zQuab website or
                  infrastructure without written permission.
                </li>
              </ul>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                5. Profile Content
              </h2>
              <p>
                You are solely responsible for the username, bio, social profile
                URLs, and any other details you submit during onboarding or
                waitlist registration. You retain ownership of your content,
                while granting zQuab a limited license to store, process, and
                display it to operate your account and evaluate waitlist
                applications.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 6 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                6. Privacy
              </h2>
              <p>
                Your use of zQuab is also governed by our{' '}
                <Link
                  to="/privacy"
                  className="font-medium text-[#70A9FF] underline hover:text-white"
                >
                  Privacy Policy
                </Link>
                , which explains how we collect, use, and protect your account
                and waitlist information.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 7 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                7. Intellectual Property
              </h2>
              <p>
                The zQuab name, logo, branding, website design, graphics,
                software, and original content are the intellectual property of
                zQuab unless otherwise stated. You may not reproduce, modify,
                distribute, or commercially exploit any part of the platform
                without prior written permission.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 8 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                8. Pre-Launch Changes &amp; Availability
              </h2>
              <p>
                zQuab is currently in pre-launch development. Features,
                waitlist tiers, and platform functionality may be modified,
                suspended, or discontinued at any time without prior notice.
                Additional product-specific terms will apply when live chat and
                creator streaming features launch.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 9 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                9. Account Suspension or Removal
              </h2>
              <p>
                We reserve the right to suspend, restrict, or remove your
                account and waitlist spot if you violate these Terms, submit
                fraudulent information, abuse the platform, or compromise
                security.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 10 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                10. Limitation of Liability
              </h2>
              <p>
                zQuab is provided on an &ldquo;as is&rdquo; and &ldquo;as
                available&rdquo; basis. To the fullest extent permitted by law,
                zQuab shall not be liable for any indirect, incidental,
                special, consequential, or punitive damages arising from your
                use of the website or waitlist.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 11 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                11. Third-Party Services
              </h2>
              <p>
                We rely on third-party infrastructure, hosting, geolocation, and
                authentication providers (such as Google OAuth) to operate the
                waitlist. We are not responsible for the independent policies or
                practices of those third-party services.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 12 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                12. Changes to These Terms
              </h2>
              <p>
                We may update these Terms from time to time as zQuab evolves
                toward launch. Continued use of zQuab after updates become
                effective constitutes acceptance of the revised Terms.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 13 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                13. Governing Law
              </h2>
              <p>
                These Terms shall be governed by and interpreted in accordance
                with the laws of India, without regard to conflict of law
                principles. Any disputes shall be subject to the exclusive
                jurisdiction of the competent courts located in Bengaluru,
                Karnataka.
              </p>
            </section>

            <hr className="border-white/[0.08]" />

            {/* Section 14 */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                14. Contact
              </h2>
              <p>
                If you have any questions regarding these Terms of Service,
                please email us at{' '}
                <a
                  href="mailto:legal@zquab.com"
                  className="font-medium text-[#70A9FF] underline hover:text-white"
                >
                  legal@zquab.com
                </a>
                .
              </p>
            </section>
          </div>
        </motion.div>

       
      </div>
    </main>
  );
}