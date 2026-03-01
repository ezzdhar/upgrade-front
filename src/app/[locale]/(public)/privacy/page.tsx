"use client";

import React from "react";
import { PrivacyHero } from "@/features/legal/components/PrivacyHero";
import { PrivacyContent } from "@/features/legal/components/PrivacyContent";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <PrivacyHero />

      {/* Main Content Body */}
      <PrivacyContent />
    </main>
  );
}
