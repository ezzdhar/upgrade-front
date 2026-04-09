"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "@/core/i18n/hooks";

export function InstructorsHero() {
  const { t, i18n } = useTranslation("instructors");
  const isRtl = i18n.language === "ar";

  return (
    <section className="relative w-full h-[400px] md:h-[480px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/instructors-hero.jpg"
          alt="Instructors Header"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-lg md:text-xl font-medium mb-4 opacity-90">
            {t("hero.title")}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            {isRtl ? (
              <>
                خير المحاضرين <span className="text-[#FFD130]">الأكثر</span> خبرة
              </>
            ) : (
              <>
                Most <span className="text-[#FFD130]">Experienced</span> Instructors
              </>
            )}
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg opacity-80 leading-relaxed font-light">
            {t("hero.description")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
