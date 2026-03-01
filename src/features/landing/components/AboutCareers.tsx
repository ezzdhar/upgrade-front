"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";

export function AboutCareers() {
  const { t } = useTranslation("about");

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-start">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#2D264B] leading-tight mb-6">
              {t("careers.title")}
            </h2>
            <p className="text-lg md:text-xl text-(--text-d3) leading-relaxed">
              {t("careers.description")}
            </p>
          </div>

          {/* Illustration */}
          <div className="flex-1 w-full max-w-xl">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/careers.svg"
                alt="Careers Illustration"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
