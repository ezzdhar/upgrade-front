"use client";

import React from "react";
import Image from "next/image";
import { Video, Calendar, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "@/core/i18n/hooks";

interface PublicLiveHeroProps {
  title: string;
  description: string;
  cover: string;
  zoomMeetingsCount?: number;
  level?: string;
}

export function PublicLiveHero({
  title,
  description,
  cover,
  zoomMeetingsCount,
  level,
}: PublicLiveHeroProps) {
  const { t } = useTranslation("courses");

  return (
    <section className="relative h-[65vh] min-h-[550px] flex items-center justify-center overflow-hidden">
      {/* Background with "LIVE" aesthetic overlay */}
      <div className="absolute inset-0">
        <Image
          src={cover || "/images/onsite.jpg"}
          alt={title}
          fill
          className="object-cover scale-105 blur-[2px]"
          priority
        />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]" />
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

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-md">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 pt-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-md border border-white/20">
              <Video className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-black whitespace-nowrap">
                {zoomMeetingsCount || 0} Zoom-Meeting
              </span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-md border border-white/20">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-black whitespace-nowrap">
                {t("details.recorded.publicLive.dates")}
              </span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-md border border-white/20">
              <BarChart3 className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-black whitespace-nowrap uppercase">
                {level ? level.replace("lang.", "") : "Intermediate"} level
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Glassy bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-(--bg-warm) to-transparent" />
    </section>
  );
}
