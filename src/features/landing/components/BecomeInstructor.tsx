"use client";

import React from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useTranslation } from "@/core/i18n/hooks";
import { ChevronRightIcon, ChevronLeftIcon } from "@/components/icons";

export function BecomeInstructor() {
  const { locale } = useParams();
  const { t } = useTranslation("home");

  const steps = t("becomeInstructor.steps", {
    returnObjects: true,
  }) as string[];
  const ArrowIcon = locale === "ar" ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <section className="py-24 bg-white">
      <div className="container px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Column: Gradient Box */}
          <div className="flex-1 w-full relative h-112.5 bg-instructor-gradient rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 p-8 md:p-12 z-10 flex flex-col justify-start">
              <span className="text-white/80 text-sm font-bold uppercase tracking-wider mb-4 block">
                {t("becomeInstructor.badge")}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight max-w-sm">
                Become an instructor
              </h2>
              <p className="text-white/70 text-base md:text-lg mb-8 max-w-xs leading-relaxed">
                {t("becomeInstructor.description")}
              </p>

              <button className="inline-flex items-center justify-center gap-2 w-fit px-8 py-3.5 bg-white text-[#312E81] font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-md transform hover:-translate-y-0.5 group">
                <span>{t("becomeInstructor.button")}</span>
                <ArrowIcon className="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </button>
            </div>

            {/* Person Image */}
            <div className="absolute bottom-0 right-0 rtl:right-auto rtl:left-0 w-2/3 h-full z-0 pointer-events-none">
              <div className="relative w-full h-full">
                <Image
                  src="/images/become.png"
                  alt="Become an instructor"
                  fill
                  className="object-contain object-bottom"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column: Steps */}
          <div className="flex-1 w-full">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#2F215A] mb-12">
              {t("becomeInstructor.title")}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center gap-5 group">
                  <div className="shrink-0 w-14 h-14 flex items-center justify-center rounded-2xl bg-[#F5F3FF] text-[#2F215A] text-xl font-bold shadow-sm transition-transform group-hover:scale-110 group-hover:bg-[#EBE7FF]">
                    {index + 1}
                  </div>
                  <p className="text-[#2F215A] font-bold text-lg leading-snug">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
