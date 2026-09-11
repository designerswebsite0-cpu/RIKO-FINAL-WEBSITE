import { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy — RIKO",
  description:
    "Privacy Policy for RIKO South American Cuisine. Learn how we collect, store, and protect your personal reservation data.",
};

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <div className="relative min-h-screen bg-[#0A0000] text-sand pt-32 pb-24 px-6 lg:px-12">
        {/* Subtle background glow */}
        <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#9E2336]/10 rounded-full blur-[140px]" />

        <div className="relative max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 border-b border-[#DF9F7E]/20 pb-8 text-center sm:text-left">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#DF9F7E] font-semibold mb-3">
              ★ Legal & Privacy Transparency
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-xs text-sand/60 font-light">
              Last Updated: August 2026 • RIKO South American Cuisine (UB City, Bengaluru)
            </p>
          </div>

          {/* Content sections */}
          <div className="space-y-10 text-sand/85 font-light leading-relaxed text-sm sm:text-base">
            <section className="bg-[#1E0408]/60 border border-[#9E2336]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-sm">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium mb-4">
                1. Overview & Scope
              </h2>
              <p>
                RIKO (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), operating at UB City, Bengaluru, is committed to safeguarding the privacy and personal data of our guests. This Privacy Policy details how we collect, store, process, and protect information when you visit our website, submit dining reservations, or interact with our digital channels.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                2. Information We Collect
              </h2>
              <p>
                To provide an exceptional dining experience, we collect specific personal data required for table bookings and communication:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sand/80 pl-2">
                <li>
                  <strong className="text-[#DF9F7E] font-normal">Reservation Contact Data:</strong> Full Name, Email Address, and Phone Number.
                </li>
                <li>
                  <strong className="text-[#DF9F7E] font-normal">Booking Details:</strong> Party size (guest count), requested dining date and time, and special requests (such as dietary restrictions, anniversary/birthday occasions, or seating preferences).
                </li>
                <li>
                  <strong className="text-[#DF9F7E] font-normal">Security & Technical Data:</strong> Your IP address (processed strictly for rate-limiting and anti-abuse protection), device browser information, and server timestamps.
                </li>
                <li>
                  <strong className="text-[#DF9F7E] font-normal">Administrative Session Data:</strong> Encrypted authentication tokens (<code className="text-[#DF9F7E]">riko_admin_session</code>) stored locally for authorized restaurant staff accessing the admin console.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                3. How We Use Your Information
              </h2>
              <p>Your personal information is used exclusively for legitimate hospitality operations:</p>
              <ul className="list-disc list-inside space-y-2 text-sand/80 pl-2">
                <li>Processing, confirming, and updating table reservations.</li>
                <li>Sending transactional confirmation emails and SMS/call updates regarding your booking.</li>
                <li>Accommodating special dietary requirements or celebratory requests.</li>
                <li>Preventing malicious automated form spam and ensuring website security via IP rate limiting.</li>
                <li>Maintaining administrative logs of reservation status changes (e.g., New → Confirmed → Completed).</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                4. Data Storage, Security & Retention
              </h2>
              <p>
                We employ industry-standard administrative, physical, and technical security controls to safeguard your data against unauthorized access, disclosure, or alteration:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sand/80 pl-2">
                <li>
                  <strong className="text-white font-normal">Encryption in Transit & Rest:</strong> All data transmitted between your browser and our servers uses SSL/TLS encryption. Database collections are stored in encrypted cloud environments (Firebase Firestore / GCP).
                </li>
                <li>
                  <strong className="text-white font-normal">Retention Period:</strong> Reservation data is retained only for as long as necessary to manage table allocations, accounting obligations, or legal compliance.
                </li>
                <li>
                  <strong className="text-white font-normal">Access Controls:</strong> Personal guest details are restricted strictly to authorized dining operations staff.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                5. Third-Party Integrations & Data Sharing
              </h2>
              <p>
                <strong className="text-[#DF9F7E] font-normal">We do NOT sell, rent, or monetize guest personal data to third-party marketers or advertisers.</strong> Data is shared only with trusted infrastructure providers supporting our core operations:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sand/80 pl-2">
                <li><strong className="text-white font-normal">Gmail SMTP / Email Providers:</strong> For delivering automated reservation confirmation messages.</li>
                <li><strong className="text-white font-normal">Firebase / Google Cloud:</strong> Secure backend database and server infrastructure hosting.</li>
                <li><strong className="text-white font-normal">Cloudinary:</strong> Optimized media and menu image delivery service.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                6. Cookies & Tracking
              </h2>
              <p>
                We utilize essential functional cookies strictly required for website operation and secure administrative login (<code className="text-[#DF9F7E]">riko_admin_session</code>). We do not deploy intrusive third-party cross-site tracking cookies.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                7. Your Rights & Contact Information
              </h2>
              <p>
                Under applicable privacy regulations (including India&apos;s Digital Personal Data Protection Act / DPDP), you have the right to request access to, correction of, or deletion of your personal reservation records stored with RIKO.
              </p>
              <p className="mt-4">
                To exercise any privacy rights or for inquiries regarding your data, please contact our team:
              </p>
              <div className="bg-[#1E0408] border border-[#DF9F7E]/30 p-5 rounded-xl mt-3 text-xs sm:text-sm space-y-1">
                <p className="text-white font-medium">RIKO South American Cuisine</p>
                <p className="text-sand/80">UB City, Vittal Mallya Road, Bengaluru, Karnataka 560001</p>
                <p className="text-[#DF9F7E]">
                  Email: <a href="mailto:reservations@theriko.com" className="underline hover:text-white">reservations@theriko.com</a>
                </p>
                <p className="text-[#DF9F7E]">
                  Phone: <a href="tel:+919972540238" className="underline hover:text-white">+91 99725 40238</a>
                </p>
              </div>
            </section>

            {/* Back link */}
            <div className="pt-8 border-t border-[#DF9F7E]/20 flex justify-between items-center text-xs">
              <Link href="/" className="text-[#DF9F7E] hover:underline font-medium">
                ← Return to Home
              </Link>
              <Link href="/terms" className="text-[#DF9F7E] hover:underline font-medium">
                View Terms & Conditions →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
