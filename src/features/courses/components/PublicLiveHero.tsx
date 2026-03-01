"use client";

import React from "react";
import Image from "next/image";
import { Video, Calendar, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "@/core/i18n/hooks";

export function PublicLiveHero() {
  const { t } = useTranslation("courses");

  return (
    <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/onsite.jpg"
        alt="Public Live Course"
        fill
        className="object-cover"
        priority
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
            Complete Full-Stack <br /> Web Development Masterclass
          </h1>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-medium">
            Master the art of full-stack development with this comprehensive
            course. Learn HTML, CSS, JavaScript, React, Node.js, MongoDB, and
            more.
          </p>

          <div className="h-px w-full bg-white/20" />

          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                <Video className="w-5 h-5 text-blue-400" />
              </div>
              <span className="font-bold">
                {t("details.recorded.publicLive.location")}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                <Calendar className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="font-bold">
                {t("details.recorded.publicLive.dates")}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                <BarChart3 className="w-5 h-5 text-orange-400" />
              </div>
              <span className="font-bold">
                {t("details.recorded.publicLive.level")}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
