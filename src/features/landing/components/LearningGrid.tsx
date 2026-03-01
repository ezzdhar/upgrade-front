"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";

export function LearningGrid() {
  const { t } = useTranslation("home");

  return (
    <section className="py-24 bg-white">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#2F215A] mb-6 leading-tight">
            {t("learningGrid.title")}
          </h2>
          <p className="text-lg text-(--text-d3) leading-relaxed">
            {t("learningGrid.description")}
          </p>
        </div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 w-full">
          {/* Large image — spans 2 cols on lg, full width on sm */}
          <div className="relative w-full h-64 sm:h-80 lg:h-96 lg:col-span-2 rounded-2xl overflow-hidden">
            <Image
              src="/images/grid.svg"
              alt="World Class Learning — main"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
              priority
            />
          </div>

          {/* Middle column — two stacked images */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:gap-5 lg:col-span-1">
            <div className="relative w-full flex-1 min-h-35 sm:min-h-40 rounded-2xl overflow-hidden">
              <Image
                src="/images/grid.svg"
                alt="World Class Learning — top"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                priority
              />
            </div>
            <div className="relative w-full flex-1 min-h-35 sm:min-h-40 rounded-2xl overflow-hidden">
              <Image
                src="/images/grid.svg"
                alt="World Class Learning — bottom"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </div>

          {/* Right tall image */}
          <div className="relative w-full h-64 sm:h-80 lg:h-96 lg:col-span-1 rounded-2xl overflow-hidden">
            <Image
              src="/images/grid.svg"
              alt="World Class Learning — side"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
