"use client";

import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden grain">
      <div className="absolute inset-0">
        <Image
          src={hero}
          alt="RIKO Red Vault Lounge & Dining Room"
          fill
          priority
          sizes="100vw"
          className="w-full h-full object-cover animate-slow-zoom brightness-105 contrast-105"
        />
        {/* Subtle vignette gradients so the image remains crystal clear */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/80" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between py-6 px-6 lg:px-12 max-w-[1500px] mx-auto w-full">
        {/* Top Spacer for Nav */}
        <div className="pt-16" />

        {/* Centered Editorial Title (Pasta e Passione style) */}
        <div className="text-center max-w-5xl mx-auto my-auto py-2 flex flex-col justify-center items-center">
          <div className="reveal inline-flex items-center gap-3 px-5 py-1.5 rounded-full border border-white/30 bg-black/30 backdrop-blur-md text-[10px] sm:text-[11px] uppercase tracking-[0.4em] text-[#DF9F7E] mb-6 font-medium">
            ★ Bengaluru — UB City
          </div>

          <h1 className="reveal font-serif text-4xl sm:text-6xl lg:text-8xl text-white tracking-[0.15em] uppercase leading-tight drop-shadow-[0_4px_25px_rgba(0,0,0,0.8)]">
            SABOR <span className="font-calligraphy text-5xl sm:text-7xl lg:text-[7.5rem] text-[#DF9F7E] font-normal lowercase px-2 align-middle drop-shadow-md">de</span> RIKO
          </h1>

          {/* Action CTAs */}
          <div className="reveal flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8">
            <Link
              href="/unlimited-steaks"
              className="px-6 py-3 bg-[#DF9F7E] text-[#250408] text-[10px] uppercase tracking-[0.3em] hover:bg-white hover:text-[#3E0E16] hover:scale-105 transition-all duration-300 font-bold rounded-full shadow-[0_10px_25px_rgba(223,159,126,0.4)] inline-flex items-center gap-2"
            >
              <Sparkles size={13} />
              Unlimited Steaks
            </Link>

            <Link
              href="/menu"
              className="px-6 py-3 bg-white text-[#3E0E16] text-[10px] uppercase tracking-[0.3em] hover:bg-[#DF9F7E] hover:text-white transition-all duration-500 font-semibold rounded-full shadow-2xl"
            >
              Explore Menu
            </Link>

            <Link
              href="/reservation"
              className="px-6 py-3 border border-white/60 bg-black/30 backdrop-blur-md text-white text-[10px] uppercase tracking-[0.3em] hover:bg-white hover:text-[#3E0E16] transition-all duration-500 font-medium rounded-full shadow-lg"
            >
              Reserve Table
            </Link>
          </div>
        </div>

        {/* Bottom indicator */}
        <div className="text-center pb-2">
          <span className="text-[9px] uppercase tracking-[0.4em] text-white/50">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
