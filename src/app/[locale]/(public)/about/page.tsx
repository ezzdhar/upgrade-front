"use client";

import React from "react";
import { AboutHero } from "@/features/landing/components/AboutHero";
import { AboutCareers } from "@/features/landing/components/AboutCareers";
import { AboutMission } from "@/features/landing/components/AboutMission";
import { CMSContent } from "@/features/static-content/components/CMSContent";

export default function AboutPage() {

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <AboutHero />

      {/* CMS Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <CMSContent field="about_us" />
        </div>
      </section>

      {/* Static Sections (Optional/Complementary) */}
      <AboutMission />
      <AboutCareers />
    </main>
  );
}
