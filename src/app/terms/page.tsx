import { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Terms & Conditions — RIKO",
  description:
    "Terms and Conditions governing table reservations, venue dining policies, and website usage at RIKO South American Cuisine, Bengaluru.",
};

export default function TermsAndConditionsPage() {
  return (
    <SiteShell>
      <div className="relative min-h-screen bg-[#0A0000] text-sand pt-32 pb-24 px-6 lg:px-12">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#9E2336]/10 rounded-full blur-[140px]" />

        <div className="relative max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 border-b border-[#DF9F7E]/20 pb-8 text-center sm:text-left">
            <p className="text-[11px] uppercase tracking-[0.4em] text-[#DF9F7E] font-semibold mb-3">
              ★ Dining & Website Terms
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-white mb-4">
              Terms & Conditions
            </h1>
            <p className="text-xs text-sand/60 font-light">
              Last Updated: August 2026 • RIKO South American Cuisine (UB City, Bengaluru)
            </p>
          </div>

          {/* Content sections */}
          <div className="space-y-10 text-sand/85 font-light leading-relaxed text-sm sm:text-base">
            <section className="bg-[#1E0408]/60 border border-[#9E2336]/30 p-6 sm:p-8 rounded-2xl backdrop-blur-sm">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium mb-4">
                1. Acceptance of Terms
              </h2>
              <p>
                Welcome to RIKO. By accessing our website, reserving a dining table, or utilizing our services at UB City, Bengaluru, you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our site or reservation services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                2. Dining Reservations Policy
              </h2>
              <p>
                We aim to provide every guest with an exceptional culinary experience. The following policies apply to all online table bookings:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sand/80 pl-2">
                <li>
                  <strong className="text-[#DF9F7E] font-normal">Table Confirmation:</strong> Submitting a reservation request online does not immediately guarantee a table until confirmed by our reservations desk via email or phone call.
                </li>
                <li>
                  <strong className="text-[#DF9F7E] font-normal">Holding Period:</strong> Reserved tables are held for a maximum of 15 minutes past the scheduled arrival time. Beyond 15 minutes without prior notice, tables may be released to waiting guests.
                </li>
                <li>
                  <strong className="text-[#DF9F7E] font-normal">Cancellations & Adjustments:</strong> If you need to cancel or adjust party sizes, please contact our team at least 4 hours prior to your reservation time.
                </li>
                <li>
                  <strong className="text-[#DF9F7E] font-normal">Large Parties & Special Events:</strong> Bookings exceeding 8 guests or private dining requests may require advance menu selection or deposit agreements.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                3. User Conduct & Form Submissions
              </h2>
              <p>
                When submitting reservation requests or contact forms on our site, you agree to provide truthful, accurate, and current contact information (name, phone number, and email). Submission of false information, automated spam, or malicious requests is strictly prohibited and will result in IP blocking.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                4. Menu Items, Pricing & Availability
              </h2>
              <p>
                All menu descriptions, seasonal ingredient availability, and prices displayed on our website are subject to change based on market availability, seasonal offerings, and chef curation. Displayed prices on the site are exclusive of statutory taxes and service charges unless specified otherwise.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                5. Intellectual Property
              </h2>
              <p>
                All text, graphics, logos, menu curation, photography, video reels, interactive components, and software scripts on this website are the exclusive intellectual property of RIKO. Reproduction, redistribution, or modification of any materials without written authorization is prohibited.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                6. Limitation of Liability
              </h2>
              <p>
                RIKO will not be liable for any indirect, incidental, or consequential damages resulting from website downtime, technical delays in reservation notifications, or external link redirections.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl text-white font-medium border-b border-[#DF9F7E]/20 pb-2">
                7. Governing Law & Jurisdiction
              </h2>
              <p>
                These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising in connection with this site or dining services shall be subject to the exclusive jurisdiction of the competent courts in Bengaluru, Karnataka.
              </p>
            </section>

            {/* Navigation links */}
            <div className="pt-8 border-t border-[#DF9F7E]/20 flex justify-between items-center text-xs">
              <Link href="/" className="text-[#DF9F7E] hover:underline font-medium">
                ← Return to Home
              </Link>
              <Link href="/privacy" className="text-[#DF9F7E] hover:underline font-medium">
                View Privacy Policy →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
