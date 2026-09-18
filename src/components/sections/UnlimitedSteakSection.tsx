"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Calendar,
  Phone,
  UtensilsCrossed,
  ShieldAlert,
  ArrowRight,
  Play,
  X,
  Instagram,
  FileText,
  ChevronDown,
  Flame,
} from "lucide-react";
import { ApiClient } from "@/lib/api-client";
import redVaultLounge from "@/assets/red-vault-lounge.jpg";
import foyerEntrance from "@/assets/foyer-entrance.jpg";
import greenLounge from "@/assets/green-lounge.jpg";

interface ReelItem {
  id?: string;
  title: string;
  tag: string;
  videoUrl?: string;
  imageUrl: string | any;
}

const ROTATING_CUTS = [
  {
    id: "main",
    name: "Chicken, Lamb & Buff Steaks",
    image: "/main%20steak%20image.png",
  },
  {
    id: "chicken",
    name: "Chicken Steak",
    image: "/chicken.png",
  },
  {
    id: "lamb",
    name: "Lamb Steak",
    image: "/lamb%20steak.png",
  },
  {
    id: "buff",
    name: "Buff Steak",
    image: "/buff%20steak.png",
  },
];

const STATIC_STEAK_REELS: ReelItem[] = [
  {
    imageUrl: redVaultLounge,
    title: "Inside the Ember Grills",
    tag: "#UnlimitedSteaks",
    videoUrl: "/riko-logo-animation.mp4",
  },
  {
    imageUrl: foyerEntrance,
    title: "Table-Side Sizzle & Refills",
    tag: "#RikoGrill",
    videoUrl: "/riko-logo-animation.mp4",
  },
  {
    imageUrl: greenLounge,
    title: "The Unlimited Lunch Experience",
    tag: "#WeekdayLunch",
    videoUrl: "/riko-logo-animation.mp4",
  },
];

const EXACT_TERMS = [
  {
    num: "01",
    title: "Individual Diners Only",
    text: "The Unlimited Steak & Fries experience is available for individual diners only. Sharing between guests is not permitted.",
  },
  {
    num: "02",
    title: "Meat Selection & Refill Rule",
    text: "Each guest must select and pay for their chosen meat selection. For example, if one guest selects Chicken and another selects Lamb, refills can only be served to the guest who has selected that particular meat.",
  },
  {
    num: "03",
    title: "Offer Inclusions",
    text: "The offer includes unlimited steaks and fries only. Kombucha and other lunch specials are available at an additional charge.",
  },
  {
    num: "04",
    title: "Direct Booking Recommended",
    text: "This offer cannot be combined with Swiggy, Zomato, or any other online aggregator offers or discounts. We recommend booking directly with RIKO to avail the experience.",
  },
  {
    num: "05",
    title: "Kids’ Pricing Policy",
    text: "• Below 5 years — Complimentary\n• 5–10 years — 50% of the applicable price\n• Above 10 years — Full price applies",
  },
];

export function UnlimitedSteakSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [reels, setReels] = useState<ReelItem[]>(STATIC_STEAK_REELS);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [showTermsModal, setShowTermsModal] = useState<boolean>(false);

  // Automatic smooth switch every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ROTATING_CUTS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function fetchReels() {
      try {
        const res = await ApiClient.getReels();
        if (res.success && Array.isArray(res.items) && res.items.length > 0) {
          setReels(res.items);
        }
      } catch {
        setReels(STATIC_STEAK_REELS);
      }
    }
    fetchReels();
  }, []);

  const activeCut = ROTATING_CUTS[currentIndex];

  return (
    <div className="relative bg-[#38060D] text-white selection:bg-[#DF9F7E]/30 overflow-x-hidden">
      
      {/* ═══════════════════════════════════════════════════════════════════
          SCREEN 1: EXPANDED BIG STEAK HERO & POLISHED EDITORIAL LAYOUT
          ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="unlimited-steaks-hero"
        className="relative h-[100dvh] min-h-[620px] max-h-[100dvh] flex flex-col justify-between items-center pt-14 pb-4 px-4 sm:px-6 bg-gradient-to-b from-[#5E0B16] via-[#3E070E] to-[#1C0206] overflow-hidden"
      >
        {/* Soft Studio Lighting & Warm Spotlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[1000px] h-[70vh] bg-[radial-gradient(circle,_rgba(255,160,110,0.3)_0%,_rgba(180,30,48,0.3)_45%,_transparent_75%)] pointer-events-none blur-3xl" />
        <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />

        {/* ── 1. TOP HEADER & SCHEDULE ── */}
        <div className="relative z-10 w-full text-center flex flex-col items-center shrink-0">
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[#DF9F7E] font-medium mb-1">
            <Flame size={12} className="text-[#DF9F7E] animate-pulse" />
            <span>RIKO · UB City</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-7xl font-light tracking-wide text-white uppercase leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
            Unlimited{" "}
            <span className="font-calligraphy normal-case text-4xl sm:text-6xl lg:text-8xl text-[#DF9F7E] px-1 font-normal drop-shadow-[0_6px_20px_rgba(0,0,0,0.95)]">
              Steak
            </span>{" "}
            &amp; Fries
          </h1>

          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/50 border border-white/15 text-[11px] sm:text-xs text-[#FAF4EA] font-medium tracking-wide backdrop-blur-md">
              <Calendar size={12} className="text-[#DF9F7E]" /> Monday to Friday
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/50 border border-white/15 text-[11px] sm:text-xs text-[#FAF4EA] font-medium tracking-wide backdrop-blur-md">
              <Clock size={12} className="text-[#DF9F7E]" /> 12:30 PM to 4:00 PM
            </span>
          </div>
        </div>

        {/* ── 2. THE STEAK: EXPANDED BIGGER CENTERPIECE (3-SECOND AUTO TRANSITION) ── */}
        <div className="relative z-10 w-full flex-1 min-h-0 flex flex-col items-center justify-center py-1">
          {/* Seductive Warm Backlight */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,170,120,0.4)_0%,_rgba(180,30,48,0.4)_45%,_transparent_75%)] rounded-full blur-2xl scale-125 pointer-events-none" />

          {/* Expanded Big Steak Visual */}
          <div className="relative w-full h-full max-h-[64vh] sm:max-h-[70vh] aspect-[4/3] flex items-center justify-center">
            {ROTATING_CUTS.map((cut, index) => (
              <div
                key={cut.id}
                className={`absolute inset-0 transition-opacity duration-1000 flex items-center justify-center ${
                  index === currentIndex
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-98 pointer-events-none"
                }`}
              >
                <div className="relative w-full h-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.98)]">
                  <Image
                    src={cut.image}
                    alt={cut.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 980px"
                    className="object-contain scale-105 sm:scale-110"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Active Cut Name & Progress Indicator */}
          <div className="flex flex-col items-center justify-center gap-1 z-20 mt-0.5">
            <div className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-[#DF9F7E] font-medium font-serif drop-shadow-sm">
              {activeCut.name}
            </div>

            <div className="flex items-center justify-center gap-1.5">
              {ROTATING_CUTS.map((cut, index) => (
                <button
                  key={cut.id}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={cut.name}
                  className={`transition-all duration-500 rounded-full cursor-pointer ${
                    index === currentIndex
                      ? "w-7 h-1.5 bg-[#DF9F7E] shadow-[0_0_10px_rgba(223,159,126,0.9)]"
                      : "w-1.5 h-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── 3. BOTTOM: SHARP RESERVATION CTA & HIGH-VISIBILITY CONTROLS ── */}
        <div className="relative z-10 w-full max-w-md mx-auto text-center flex flex-col items-center shrink-0 gap-2.5">
          
          {/* Main Sharp Reservation CTA */}
          <Link
            href="/reservation?experience=unlimited-steaks"
            className="w-full py-4 bg-[#DF9F7E] text-[#250408] text-xs sm:text-sm uppercase tracking-[0.25em] font-bold rounded-full hover:bg-white hover:scale-[1.02] transition-all duration-300 shadow-[0_10px_30px_rgba(223,159,126,0.45)] inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <UtensilsCrossed size={16} />
            Reserve Unlimited Steak Table
            <ArrowRight size={15} />
          </Link>

          {/* Action Row: Direct Call & Prominent Terms & Conditions Button */}
          <div className="grid grid-cols-2 gap-2.5 w-full">
            <a
              href="tel:+919972540238"
              className="py-2.5 px-3 rounded-xl bg-black/50 border border-white/20 hover:border-[#DF9F7E] text-white/90 hover:text-white text-[11px] sm:text-xs uppercase tracking-wider font-medium transition-all duration-300 inline-flex items-center justify-center gap-1.5 backdrop-blur-md shadow-sm"
            >
              <Phone size={13} className="text-[#DF9F7E]" />
              <span>Call +91 99725 40238</span>
            </a>

            <button
              type="button"
              onClick={() => setShowTermsModal(true)}
              className="py-2.5 px-3 rounded-xl bg-[#DF9F7E]/20 hover:bg-[#DF9F7E] text-[#FAF4EA] hover:text-[#250408] border border-[#DF9F7E]/50 text-[11px] sm:text-xs uppercase tracking-wider font-semibold transition-all duration-300 inline-flex items-center justify-center gap-1.5 backdrop-blur-md shadow-sm cursor-pointer"
            >
              <ShieldAlert size={14} className="text-[#DF9F7E]" />
              <span>Terms &amp; Conditions</span>
            </button>
          </div>

          {/* Jump Down */}
          <a
            href="#offer-details"
            className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#DF9F7E]/70 hover:text-white transition-colors"
          >
            <span>Offer Details</span>
            <ChevronDown size={11} className="animate-bounce" />
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SCREEN 2: MEAT OPTIONS (FIRST) -> CONCEPT NOTE -> REELS -> TERMS
          ═══════════════════════════════════════════════════════════════════ */}
      <section
        id="offer-details"
        className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10 bg-[#38060D]"
      >
        {/* Ambient Backlight */}
        <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-[radial-gradient(circle,_rgba(223,159,126,0.1)_0%,_transparent_70%)] pointer-events-none" />
        <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(110,15,26,0.25)_0%,_transparent_70%)] pointer-events-none" />

        {/* ── 1. THE MEAT OPTIONS / CUTS (BEFORE CONCEPT NOTE) ─────────── */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#DF9F7E] font-medium block mb-1">
              ★ The Meat Selection
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal">
              Chicken, Lamb &amp; Buff Steaks
            </h2>
            <p className="text-xs sm:text-sm text-white/70 font-light mt-2">
              Freshly grilled to order and served in successive rounds at the table.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {ROTATING_CUTS.filter((c) => c.id !== "main").map((cut) => (
              <div
                key={cut.name}
                className="relative rounded-3xl border border-white/15 bg-black/45 p-6 sm:p-8 flex flex-col justify-between hover:border-[#DF9F7E]/60 transition-all duration-500 group shadow-2xl text-center"
              >
                <div className="relative aspect-[4/3] w-full my-2 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(223,159,126,0.2)_0%,_transparent_70%)] rounded-full blur-lg pointer-events-none" />
                  <div className="relative w-full h-full drop-shadow-[0_15px_25px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-500">
                    <Image
                      src={cut.image}
                      alt={cut.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain"
                    />
                  </div>
                </div>

                <h3 className="font-serif text-2xl text-white font-medium my-3 group-hover:text-[#DF9F7E] transition-colors">
                  {cut.name}
                </h3>

                <div className="pt-3 border-t border-white/10">
                  <Link
                    href="/reservation?experience=unlimited-steaks"
                    className="text-xs uppercase tracking-wider text-[#DF9F7E] hover:text-white transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    Reserve Table <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 2. CONCEPT NOTE ─────────────────────────────────────────── */}
        <div className="rounded-3xl border border-[#DF9F7E]/40 bg-black/50 p-8 sm:p-12 lg:p-14 mb-20 shadow-2xl backdrop-blur-md">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.35em] text-[#DF9F7E] font-semibold mb-4">
              <FileText size={14} />
              <span>Concept Note</span>
            </div>

            <div className="space-y-5 text-sm sm:text-base text-white/90 font-light leading-relaxed">
              <p className="font-serif text-2xl sm:text-3xl text-white font-normal leading-snug">
                RIKO’s Unlimited Steak Lunch brings the theatre of the grill to a refined weekday dining experience.
              </p>
              <p>
                Designed for those who appreciate exceptional cuts, thoughtful service and the pleasure of taking their time, the experience features Chicken, Lamb and Buff steaks, freshly grilled to order and served in successive rounds at the table.
              </p>
              <p>
                Rather than choosing a single preparation, guests are invited to explore the selection at their own pace — discovering different cuts, flavours and textures with every round.
              </p>
              <p>
                Accompanied by a crisp Caesar salad and refreshing kombucha, the experience balances indulgence with an effortless, leisurely rhythm.
              </p>
              <p className="font-serif italic text-base sm:text-lg text-[#DF9F7E] pt-2 border-t border-white/10">
                It is a lunch designed to be savoured, not rushed — where the grill remains at the centre of the table, service flows naturally, and another serving is always an invitation away.
              </p>
            </div>
          </div>
        </div>

        {/* ── 3. REELS ─────────────────────────────────────────────────── */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#DF9F7E] font-medium block mb-1 flex items-center gap-1.5">
                <Instagram size={13} /> RIKO Reels
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                Culinary Reels
              </h3>
            </div>
            <a
              href="https://www.instagram.com/riko.experience"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-wider text-[#DF9F7E] hover:text-white transition-colors inline-flex items-center gap-1 font-medium"
            >
              @riko.experience <ArrowRight size={12} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reels.map((r, i) => (
              <div
                key={r.title + i}
                onClick={() => r.videoUrl && setSelectedVideo(r.videoUrl)}
                className="relative aspect-[9/16] sm:aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 group cursor-pointer bg-black/50 shadow-xl"
              >
                {typeof r.imageUrl === "string" ? (
                  <img
                    src={r.imageUrl}
                    alt={r.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={r.imageUrl}
                    alt={r.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/20" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm border border-[#DF9F7E]/50 flex items-center justify-center text-white group-hover:bg-[#DF9F7E] group-hover:text-[#250408] group-hover:scale-110 transition-all duration-300 shadow-xl">
                    <Play size={18} fill="currentColor" className="ml-0.5" />
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-[#DF9F7E] font-medium block mb-1">
                    {r.tag}
                  </span>
                  <h4 className="font-serif text-lg text-white leading-tight">
                    {r.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 4. TERMS & CONDITIONS SECTION ────────────────────────────── */}
        <div id="terms-section" className="rounded-3xl border border-white/20 bg-black/55 p-8 sm:p-10 lg:p-12 mb-16 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/10">
            <ShieldAlert className="text-[#DF9F7E]" size={24} />
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium">
                Terms &amp; Conditions
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXACT_TERMS.map((term) => (
              <div
                key={term.num}
                className="p-5 rounded-2xl border border-white/10 bg-black/40 flex flex-col justify-between space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#DF9F7E] font-bold">
                    {term.num}
                  </span>
                </div>
                {term.title && (
                  <h4 className="font-serif text-base text-white font-medium">
                    {term.title}
                  </h4>
                )}
                <p className="text-xs text-white/85 font-light leading-relaxed whitespace-pre-line">
                  {term.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── 5. DIRECT RESERVATION FOOTER ─────────────────────────────── */}
        <div className="relative rounded-3xl overflow-hidden border border-[#DF9F7E]/50 bg-gradient-to-r from-[#3B070E] via-[#5C0A15] to-[#2B0408] p-8 sm:p-12 text-center shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
              Unlimited Steaks &amp; Fries
            </h3>

            <p className="text-sm text-white/80 font-light leading-relaxed">
              Monday to Friday · 12:30 PM to 4:00 PM
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/reservation?experience=unlimited-steaks"
                className="w-full sm:w-auto px-9 py-4 bg-[#DF9F7E] text-[#250408] text-xs uppercase tracking-[0.25em] font-bold rounded-full hover:bg-white hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_30px_rgba(223,159,126,0.35)] inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <UtensilsCrossed size={16} />
                Reserve Steak Table
                <ArrowRight size={15} />
              </Link>

              <a
                href="tel:+919972540238"
                className="w-full sm:w-auto px-7 py-4 rounded-full border border-white/20 hover:border-[#DF9F7E] text-white text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 inline-flex items-center justify-center gap-2 bg-black/40 backdrop-blur-sm"
              >
                <Phone size={15} className="text-[#DF9F7E]" />
                RIKO Reservations: +91 99725 40238
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* ── PROMINENT TERMS & CONDITIONS MODAL (ACCESSIBLE FROM SCREEN 1) ─── */}
      {showTermsModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#1A0306] border border-[#DF9F7E]/50 rounded-3xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl">
            <button
              onClick={() => setShowTermsModal(false)}
              className="absolute top-5 right-5 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer"
              aria-label="Close Terms"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-white/10">
              <ShieldAlert className="text-[#DF9F7E]" size={24} />
              <div>
                <h3 className="font-serif text-2xl text-white font-medium">
                  Terms &amp; Conditions
                </h3>
                <p className="text-xs text-white/60 font-light">
                  Unlimited Steak &amp; Fries Experience Policies
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {EXACT_TERMS.map((term) => (
                <div key={term.num} className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#DF9F7E] font-bold">{term.num}</span>
                    {term.title && <h4 className="font-serif text-sm text-white font-medium">{term.title}</h4>}
                  </div>
                  <p className="text-xs text-white/85 font-light leading-relaxed whitespace-pre-line">
                    {term.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-center">
              <button
                onClick={() => setShowTermsModal(false)}
                className="px-8 py-3 bg-[#DF9F7E] text-[#250408] text-xs uppercase tracking-wider font-bold rounded-full hover:bg-white transition-all cursor-pointer"
              >
                Close &amp; Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── VIDEO OVERLAY MODAL FOR REELS ─────────────────────────────── */}
      {selectedVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-md">
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors cursor-pointer"
            aria-label="Close video"
          >
            <X size={24} />
          </button>
          <div className="relative w-full max-w-sm sm:max-w-md aspect-[9/16] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black">
            <video
              src={selectedVideo}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

    </div>
  );
}
