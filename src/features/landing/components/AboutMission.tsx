"use client";

import React from "react";
import Image from "next/image";
import { Target, Eye } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

export function AboutMission() {
  const { t } = useTranslation("about");

  return (
    <section className="py-20 md:py-32 bg-(--bg-warm) relative overflow-hidden">
      {/* Background Icon Decoration */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 opacity-5 pointer-events-none">
        <div className="relative w-40 h-40">
          <Image
            src="/images/mission_up.svg"
            alt="Decoration"
            fill
            className="object-contain"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#2D264B] mb-4">
            {t("mission.title")}
          </h2>
          <p className="text-lg text-(--text-d3) font-medium">
            {t("mission.subtitle")}
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Mission Card */}
          <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-sm border border-(--border) flex flex-col items-center text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 rounded-2xl bg-(--bg-warm) flex items-center justify-center mb-8 border border-(--border) group-hover:bg-[#2D264B] group-hover:text-white transition-colors">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-[#2D264B] mb-6">
              {t("mission.ourMission.title")}
            </h3>
            <p className="text-base md:text-lg text-(--text-d3) leading-relaxed">
              {t("mission.ourMission.text")}
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-sm border border-(--border) flex flex-col items-center text-center group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 rounded-2xl bg-(--bg-warm) flex items-center justify-center mb-8 border border-(--border) group-hover:bg-[#2D264B] group-hover:text-white transition-colors">
              <Eye className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-[#2D264B] mb-6">
              {t("mission.ourVision.title")}
            </h3>
            <p className="text-base md:text-lg text-(--text-d3) leading-relaxed">
              {t("mission.ourVision.text")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
