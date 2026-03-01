"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

export function PrivacyHero() {
  const { t } = useTranslation("legal");

  return (
    <section className="bg-[#F8F6FF] py-16 md:py-20 border-b border-(--border)">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#2D264B] flex items-center justify-center shadow-lg shadow-[#2D264B]/20">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-[#2D264B]">
            {t("privacy.hero.title")}
          </h1>
        </div>
        <p className="text-sm md:text-base text-(--text-d3) font-medium opacity-70 ml-16 md:ml-20">
          {t("privacy.hero.effectiveDate")}
        </p>
      </div>
    </section>
  );
}
