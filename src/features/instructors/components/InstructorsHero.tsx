"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "@/core/i18n/hooks";

export function InstructorsHero() {
  const { t } = useTranslation("instructors");

  return (
    <section className="relative w-full h-[350px] md:h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/instructors-hero.jpg"
          alt="Instructors Header"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            {t("hero.title")}
          </h1>
          <p className="text-base md:text-lg opacity-80 leading-relaxed font-light">
            {t("hero.description")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
