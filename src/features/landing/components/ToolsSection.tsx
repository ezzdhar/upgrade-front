"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { useTranslation } from "@/core/i18n/hooks";

export function ToolsSection() {
  const { locale } = useParams();
  const { t } = useTranslation("home");

  const ArrowIcon = locale === "ar" ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Side: Content */}
          <div className="flex-1 text-center lg:text-left rtl:lg:text-right">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[#2F215A] mb-6 leading-tight">
              {t("tools.title")}
            </h2>
            <p className="text-lg text-(--text-d3) mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t("tools.description")}
            </p>

            <Link
              href={`/${locale}/tools`}
              className="group inline-flex items-center gap-2 text-(--p-d1) font-bold text-lg hover:text-(--primary) transition-colors"
            >
              <span>{t("tools.link")}</span>
              <ArrowIcon className="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>

          {/* Right Side: Radar Chart Image */}
          <div className="flex-1 relative w-full max-w-[600px] aspect-square">
            <Image
              src="/images/tools.svg"
              alt="Tools Radar Chart"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
