"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";

export function PartnersSection() {
  const { t } = useTranslation("home");

  const details = t("industryPartners.details", {
    returnObjects: true,
  }) as string[];

  return (
    <section className="bg-[#0F0819] text-white overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left Column: Content */}
          <div className="flex-1 w-full py-8">
            <span className="text-white/60 text-sm font-medium uppercase tracking-wider mb-2 block">
              {t("industryPartners.badge")}
            </span>
            <h2 className="text-2xl lg:text-4xl font-extrabold text-white mb-6 leading-tight max-w-2xl">
              {t("industryPartners.title")}
            </h2>

            <div className="space-y-2 max-w-2xl">
              <p className="text-base text-white/80 leading-relaxed font-bold">
                {t("industryPartners.description")}
              </p>

              {details.map((detail, index) => (
                <p
                  key={index}
                  className="text-base text-white/60 leading-relaxed"
                >
                  {detail}
                </p>
              ))}
            </div>

            <button className="mt-8 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/20 transition-all duration-300 shadow-lg transform hover:-translate-y-0.5">
              {t("industryPartners.button")}
            </button>
          </div>

          {/* Right Column: Partners Image */}
          <div className="flex-1 w-full relative">
            <div className="relative w-full h-150 mx-auto">
              <Image
                src="/images/partners.svg"
                alt="Our Industry Partners"
                fill
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
