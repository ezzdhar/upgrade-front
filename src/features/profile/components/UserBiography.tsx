"use client";

import React from "react";
import { useTranslation } from "@/core/i18n/hooks";

export function UserBiography() {
  const { t } = useTranslation("profile");

  return (
    <section className="py-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white p-8 md:p-12 rounded-[40px] border border-(--border) shadow-sm">
          <h2 className="text-2xl md:text-3xl font-black text-[#2D264B] mb-6">
            {t("biography.title")}
          </h2>
          <p className="text-base md:text-lg text-(--text-d3) leading-relaxed">
            Aspiring UI/UX designer driven by curiosity and creativity. Focused
            on learning user research, interaction design, and visual design
            principles to craft meaningful and seamless user experiences.
          </p>
        </div>
      </div>
    </section>
  );
}
