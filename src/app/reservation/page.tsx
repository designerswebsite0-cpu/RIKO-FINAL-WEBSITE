import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ReservationsSection } from "@/components/sections/ReservationsSection";

export const metadata: Metadata = {
  title: "Reservation — RIKO",
  description:
    "Book a table for your immersive dining experience at RIKO in UB City, Bengaluru. Fire counter seating, chef's tastings, and private dining requests.",
};

export default function ReservationPage() {
  return (
    <SiteShell>
      <Suspense fallback={<div className="min-h-screen bg-[#120204]" />}>
        <ReservationsSection />
      </Suspense>
    </SiteShell>
  );
}
