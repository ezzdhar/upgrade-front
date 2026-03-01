"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight, Star, Users, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

export function CourseDetailsHero({
  showImage = true,
}: {
  showImage?: boolean;
}) {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-center">
      {/* Content Side */}
      <div className="flex-1 space-y-6 text-start">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-3 text-sm font-medium">
          <span className="px-3 py-1 bg-(--p-l5) text-(--primary) rounded-full">
            Civil Engineering
          </span>
          <ChevronRight
            className={cn("w-4 h-4 text-(--text-muted)", isRtl && "rotate-180")}
          />
          <span className="px-3 py-1 bg-(--p-l5) text-(--primary) rounded-full">
            Industrial Measurement Systems
          </span>
        </nav>

        {/* Rating & Stats */}
        <div className="flex flex-wrap items-center gap-y-3 gap-x-2 md:gap-x-4">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-4 h-4 text-[#FFD130] fill-[#FFD130]" />
            ))}
          </div>
          <span className="text-sm font-bold text-(--text-d1)">5.0</span>
          <span className="text-sm text-(--text-muted)">
            (2,340 {t("details.info.reviews")})
          </span>
          <div className="hidden md:block h-4 w-px bg-(--border)" />
          <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-bold">
            <Users className="w-4 h-4 text-(--primary)" />
            500 {t("recorded.enrollment.enrolled")}
          </div>
          <div className="hidden md:block h-4 w-px bg-(--border)" />
          <div className="flex items-center gap-1.5 text-xs text-(--text-d2) font-bold">
            <Clock className="w-4 h-4 text-(--primary)" />
            {t("recorded.enrollment.lastUpdate")} April, 2025
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl lg:text-5xl font-black text-(--text-d1) leading-tight">
          Complete Full-Stack Web Development Masterclass
        </h1>

        {/* Description */}
        <p className="text-base text-(--text-d3) leading-relaxed max-w-3xl">
          Master the art of full-stack development with this comprehensive
          course. Learn HTML, CSS, JavaScript, React, Node.js, MongoDB, and
          more. Build real-world projects and gain the skills needed to become a
          professional web developer.
        </p>

        {/* Instructor */}
        <div className="flex items-center gap-4 pt-4">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-(--primary)">
            <Image
              src="https://i.pravatar.cc/150?u=nasser"
              alt="Mohamed Nasser"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-(--text-muted) font-bold uppercase tracking-wider">
              {t("details.info.instructor")}
            </span>
            <span className="text-lg font-black text-(--text-d1)">
              Mohamed Nasser
            </span>
          </div>
        </div>
      </div>

      {/* Image Side - Optional */}
      {showImage && (
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-full max-w-[550px] aspect-4/3"
          >
            <Image
              src="/images/thumbnail.svg"
              alt="Course Thumbnail"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </div>
      )}
    </div>
  );
}
