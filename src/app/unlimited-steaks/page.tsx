import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { UnlimitedSteakSection } from "@/components/sections/UnlimitedSteakSection";

export const metadata: Metadata = {
  title: "Unlimited Steaks & Fries — Weekday Lunch Special — RIKO",
  description:
    "RIKO’s Unlimited Steak Lunch in UB City, Bengaluru. Monday to Friday 12:30 PM to 4:00 PM. Chicken, Lamb & Buff steaks grilled to order with unlimited fries and Caesar salad.",
};

export default function UnlimitedSteaksPage() {
  return (
    <SiteShell>
      <div className="pt-20">
        <UnlimitedSteakSection />
      </div>
    </SiteShell>
  );
}
