"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/core/i18n/hooks";

export function InstructorsHero() {
  const { t } = useTranslation("instructors");

  return (
    <section className="relative w-full flex items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="container relative z-10 px-6 pt-12 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="inline-block text-primary text-lg md:text-3xl font-medium mb-4 opacity-90">
            {t("hero.title")}
          </h3>

          <p className="max-w-2xl text-[#666] mx-auto text-base md:text-lg opacity-80 leading-relaxed font-light">
            {t("hero.description")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
