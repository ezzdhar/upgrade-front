"use client";

import React from "react";
import { useTranslation } from "@/core/i18n/hooks";

export function AboutHero() {
  const { t } = useTranslation("about");

  return (
    <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-[#0F0819]">
      {/* Background Image/Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 grayscale"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }} // Using existing hero bg or default dark
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0819]/80 to-[#0F0819]" />

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {t("hero.title")}
        </h1>
        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed mb-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          {t("hero.description")}
        </p>
        <button className="bg-[#5B4E77] text-white px-10 py-4 rounded-full font-bold hover:bg-[#6D5E8C] transition-all shadow-xl active:scale-95 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          {t("hero.cta")}
        </button>
      </div>
    </section>
  );
}
