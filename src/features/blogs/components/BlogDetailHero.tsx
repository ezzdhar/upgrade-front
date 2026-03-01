"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";

export function BlogDetailHero() {
  const { t } = useTranslation("blogs");

  return (
    <section className="pt-20 pb-12 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-black text-[#2D264B] mb-12 leading-tight max-w-4xl mx-auto">
            {t("detail.content.title")}
          </h1>

          <div className="relative aspect-16/9 md:aspect-21/9 rounded-[40px] overflow-hidden shadow-2xl">
            <Image
              src="/images/blog-1.jpg"
              alt="Blog Hero"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl text-(--text-d3) leading-relaxed font-medium">
            {t("detail.content.intro")}
          </p>
        </div>
      </div>
    </section>
  );
}
