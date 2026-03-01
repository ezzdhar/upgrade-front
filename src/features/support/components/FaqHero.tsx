"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";

export function FaqHero() {
  const { t } = useTranslation("common");

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-start">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#2D264B] leading-[1.1] mb-6 whitespace-pre-line">
              {t("faq.hero.title")}
            </h1>
            <p className="text-lg md:text-xl text-(--text-d3) leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
              {t("faq.hero.subtitle")}
            </p>
            <button className="bg-[#2D264B] text-white px-10 py-4 rounded-xl font-black hover:bg-[#3D3560] transition-all shadow-lg active:scale-95">
              {t("faq.hero.cta")}
            </button>
          </div>

          {/* Image */}
          <div className="flex-1 flex justify-center w-full max-w-xl">
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="/images/faq.svg"
                alt="FAQ Illustration"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
