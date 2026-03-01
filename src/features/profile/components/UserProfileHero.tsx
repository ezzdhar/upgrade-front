"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Phone, Edit3, Share2 } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

export function UserProfileHero() {
  const { t } = useTranslation("profile");

  return (
    <section className="bg-white border-b border-(--border)">
      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="relative rounded-3xl overflow-hidden border border-(--border) shadow-sm bg-white font-inter">
          {/* Cover Image */}
          <div className="relative h-48 md:h-72 w-full">
            <Image
              src="/images/instructor-cover.jpg" // Reusing cover for now
              alt="Cover"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Profile Content */}
          <div className="px-6 md:px-12 pb-10">
            <div className="relative flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 md:-mt-20">
              {/* Avatar */}
              <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white shrink-0">
                <Image
                  src="/images/instructor-large.jpg" // Using user avatar
                  alt="Muhamed Nasser"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name and Info */}
              <div className="flex-1 pt-4 md:pt-0">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-black text-(--text-d1) mb-2">
                      Muhamed Nasser
                    </h1>
                    <p className="text-lg font-bold text-(--text-d3) mb-4">
                      UI UX Designer & Graphic Designer
                    </p>

                    {/* Contact Info Row */}
                    <div className="flex flex-wrap items-center gap-6">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF9FF] border border-(--border)">
                        <MapPin className="w-4 h-4 text-(--primary)" />
                        <span className="text-sm font-medium text-(--text-d2)">
                          New Damietta, Almarkazya 20 st
                        </span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF9FF] border border-(--border)">
                        <Phone className="w-4 h-4 text-(--primary)" />
                        <span className="text-sm font-medium text-(--text-d2)">
                          010-23-567-149
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2D264B] text-white font-bold hover:bg-[#3D3465] transition-all shadow-lg shadow-[#2D264B]/20">
                      <Edit3 className="w-4 h-4" />
                      {t("hero.editProfile")}
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#F6F5FF] text-[#2D264B] border border-(--border) hover:bg-(--bg-warm) transition-all">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
