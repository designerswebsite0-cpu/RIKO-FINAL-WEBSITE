"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function PrivacyConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted or acknowledged privacy consent
    const consent = localStorage.getItem("riko_privacy_consent");
    if (!consent) {
      // Delay slightly for a smooth, non-intrusive entrance after page load
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("riko_privacy_consent", "accepted_" + new Date().toISOString());
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Privacy & Cookie Consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 z-[9999] max-w-md animate-in fade-in slide-in-from-bottom-6 duration-500"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#DF9F7E]/40 bg-gradient-to-b from-[#1E0408]/95 via-[#160205]/95 to-[#0A0000]/95 p-5 sm:p-6 shadow-[0_12px_40px_rgba(0,0,0,0.8),0_0_25px_-5px_rgba(223,159,126,0.25)] backdrop-blur-xl">
        {/* Ambient top border glow line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DF9F7E]/60 to-transparent" />

        <div className="flex flex-col gap-3">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#DF9F7E] font-semibold flex items-center gap-1.5">
              <span>✦</span> Privacy & Dining Notice
            </span>
            <button
              onClick={handleAccept}
              aria-label="Close consent popup"
              className="text-white/40 hover:text-white text-xs transition-colors p-1"
            >
              ✕
            </button>
          </div>

          {/* Description */}
          <p className="text-xs text-sand/85 font-light leading-relaxed">
            We collect essential reservation data (such as your name, contact, and party preferences) and use functional cookies to ensure a secure, personalized dining experience. By continuing, you agree to our processing as outlined in our{" "}
            <Link
              href="/privacy"
              className="text-[#DF9F7E] underline hover:text-white transition-colors font-medium"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/terms"
              className="text-[#DF9F7E] underline hover:text-white transition-colors font-medium"
            >
              Terms
            </Link>.
          </p>

          {/* Action Buttons */}
          <div className="mt-1 flex items-center justify-end gap-3 pt-2 border-t border-[#DF9F7E]/15">
            <Link
              href="/privacy"
              className="text-[10px] uppercase tracking-[0.25em] text-white/70 hover:text-[#DF9F7E] transition-colors"
            >
              Learn More
            </Link>
            <button
              onClick={handleAccept}
              className="px-5 py-2.5 bg-[#DF9F7E] text-[#3E1017] text-[10px] uppercase tracking-[0.3em] font-semibold rounded-md hover:bg-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 active:scale-95"
            >
              Accept & Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
