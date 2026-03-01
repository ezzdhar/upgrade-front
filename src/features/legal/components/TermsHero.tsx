"use client";

import React from "react";
import { ShieldAlert } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

export function TermsHero() {
  const { t } = useTranslation("legal");

  return (
    <section className="bg-[#0F0819] py-20 md:py-32 text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-(--primary) opacity-5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
            <ShieldAlert className="w-10 h-10 text-white" />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
          {t("terms.hero.title")}
        </h1>

        <p className="text-base md:text-lg text-white/70 max-w-3xl mx-auto leading-relaxed mb-4">
          {t("terms.hero.description")}
        </p>

        <span className="text-sm font-medium text-white/40 italic">
          {t("terms.hero.lastUpdated")}
        </span>
      </div>
    </section>
  );
}
