"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";

export function BlogContent() {
  const { t } = useTranslation("blogs");

  return (
    <div className="flex-1 space-y-12">
      {/* Section 1 */}
      <div id="foundations" className="space-y-6">
        <h2 className="text-3xl md:text-4xl font-black text-[#2D264B]">
          {t("detail.content.sectionTitle")}
        </h2>
        <p className="text-lg text-(--text-d3) leading-relaxed">
          {t("detail.content.sectionText")}
        </p>

        <div className="relative aspect-16/10 rounded-[32px] overflow-hidden shadow-lg mt-8">
          <Image
            src="/images/blog-2.jpg"
            alt="Engineering foundations"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Repeating section content for mock-up flow */}
      <div id="tools" className="space-y-6 pt-10">
        <h2 className="text-3xl md:text-4xl font-black text-[#2D264B]">
          {t("detail.sidebar.tools")}
        </h2>
        <p className="text-lg text-(--text-d3) leading-relaxed">
          Learning the right software and industry tools is essential for modern
          engineers. From Revit and AutoCAD to advanced structural analysis
          software, being proficient in these tools bridges the gap between
          theoretical knowledge and professional delivery.
        </p>
      </div>

      {/* Add more sections as needed or keep it clean for now */}
    </div>
  );
}
