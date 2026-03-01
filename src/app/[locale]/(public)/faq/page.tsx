"use client";

import React from "react";
import { FaqHero } from "@/features/support/components/FaqHero";
import { FaqSection } from "@/features/support/components/FaqSection";

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <FaqHero />

      {/* Questions & Accordions Section */}
      <FaqSection />
    </main>
  );
}
