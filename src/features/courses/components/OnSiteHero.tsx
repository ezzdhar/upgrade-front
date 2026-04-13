"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Calendar, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "@/core/i18n/hooks";

interface OnSiteHeroProps {
  title: string;
  description: string;
  cover: string;
  location?: string;
  level?: string;
}

export function OnSiteHero({
  title,
  description,
  cover,
  location,
  level,
}: OnSiteHeroProps) {
  const { t } = useTranslation("courses");

  return (
    <section className="relative h-[65vh] min-h-[550px] flex items-center justify-center overflow-hidden">
      {/* Background with premium overlay */}
      <div className="absolute inset-0">
        <Image
          src={cover || "/images/onsite.jpg"}
          alt={title}
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1.5px]" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-10"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight drop-shadow-2xl">
            {title}
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-bold drop-shadow-md">
            {description}
          </p>

          <div className="space-y-8 pt-4">
            <div className="w-full max-w-lg mx-auto h-px bg-white/20" />

            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-white/80" />
                <span className="text-sm md:text-base font-bold text-white/90">
                  {location || t("details.recorded.onsite.location")}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Calendar className="w-5 h-5 text-white/80" />
                <span className="text-sm md:text-base font-bold text-white/90">
                  {t("details.recorded.onsite.dates")}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <BarChart3 className="w-5 h-5 text-white/80" />
                <span className="text-sm md:text-base font-bold text-white/90 capitalize">
                  {level
                    ? t(`filters.levels.${level.replace("lang.", "")}`)
                    : t("filters.levels.intermediate")}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Glassy bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-(--bg-warm) to-transparent" />
    </section>
  );
}
