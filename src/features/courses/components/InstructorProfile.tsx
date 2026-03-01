"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Play, Users, ArrowRight } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";

export function InstructorProfile() {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  return (
    <div className="bg-white border border-(--border) rounded-3xl p-8 lg:p-12 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl lg:text-3xl font-black text-(--text-d1)">
          {t("recorded.instructor.title")}
        </h2>
        <Link
          href="/instructor/muhamed-nasser"
          className="text-(--primary) font-bold text-sm hover:underline flex items-center gap-2"
        >
          {t("recorded.instructor.viewProfile")}
          <ArrowRight className={cn("w-4 h-4", isRtl && "rotate-180")} />
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-3xl overflow-hidden shrink-0 shadow-lg rotate-3 group hover:rotate-0 transition-transform duration-500">
          <Image
            src="https://i.pravatar.cc/300?u=nasser"
            alt="Muhamed Nasser"
            fill
            className="object-cover"
          />
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-2xl font-black text-(--text-d1)">
              Muhamed Nasser
            </h3>
            <p className="text-(--text-muted) font-medium">
              UI UX Designer & Graphic Designer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-8">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#FFD130] fill-[#FFD130]" />
              <span className="text-sm font-black text-(--text-d1)">4.9</span>
              <span className="text-sm text-(--text-muted)">
                {t("recorded.instructor.rating")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Play className="w-5 h-5 text-(--primary)" />
              <span className="text-sm font-black text-(--text-d1)">12</span>
              <span className="text-sm text-(--text-muted)">
                {t("recorded.instructor.courses")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-(--primary)" />
              <span className="text-sm font-black text-(--text-d1)">60</span>
              <span className="text-sm text-(--text-muted)">
                {t("recorded.instructor.students")}
              </span>
            </div>
          </div>

          <p className="text-(--text-d3) leading-relaxed">
            Master the art of full-stack development with this comprehensive
            course. Learn HTML, CSS, JavaScript, React, Node.js, MongoDB, and
            more. Build real-world projects and gain the skills needed to become
            a professional web developer.
          </p>
        </div>
      </div>
    </div>
  );
}
