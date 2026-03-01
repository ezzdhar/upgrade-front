"use client";

import React from "react";
import { useTranslation } from "@/core/i18n/hooks";

export function BlogsHero() {
  const { t } = useTranslation("blogs");

  return (
    <section className="pt-20 pb-12 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl">
          <span className="text-lg font-bold text-(--text-muted) mb-4 block">
            {t("hero.badge")}
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-[#2D264B] mb-6 leading-tight">
            {t("hero.title")}
          </h1>
          <p className="text-lg md:text-xl text-(--text-muted) leading-relaxed max-w-5xl">
            {t("hero.description")}
          </p>
        </div>
      </div>
    </section>
  );
}
