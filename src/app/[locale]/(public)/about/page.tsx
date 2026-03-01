import React from "react";
import { AboutHero } from "@/features/landing/components/AboutHero";
import { AboutCareers } from "@/features/landing/components/AboutCareers";
import { AboutMission } from "@/features/landing/components/AboutMission";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <AboutHero />

      {/* Careers Section */}
      <AboutCareers />

      {/* Mission & Vision Section */}
      <AboutMission />
    </main>
  );
}
