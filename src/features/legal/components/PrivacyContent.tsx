/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";

export function PrivacyContent() {
  const { t } = useTranslation("legal");

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Main Text Content (70%) */}
          <div className="flex-1 space-y-12 max-w-4xl">
            {/* Introduction */}
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#2D264B] mb-6">
                {t("privacy.content.introduction.title")}
              </h2>
              <p className="text-base md:text-lg text-(--text-d3) leading-relaxed">
                {t("privacy.content.introduction.text")}
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#2D264B] mb-6">
                {t("privacy.content.infoCollect.title")}
              </h2>
              <p className="text-base md:text-lg text-(--text-d3) leading-relaxed mb-6">
                {t("privacy.content.infoCollect.text")}
              </p>
              <ul className="space-y-4">
                {(t("privacy.content.infoCollect.items") as any).map(
                  (item: any, idx: number) => (
                    <li key={idx} className="flex gap-3">
                      <span className="shrink-0 w-2 h-2 rounded-full bg-(--primary) mt-2.5" />
                      <p className="text-base md:text-lg text-(--text-d3) leading-relaxed">
                        <strong className="text-(--text-d1)">
                          {item.label}:
                        </strong>{" "}
                        {item.text}
                      </p>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* How We Use Your Information */}
            <div className="relative">
              <h2 className="text-2xl md:text-3xl font-black text-[#2D264B] mb-6">
                {t("privacy.content.howUse.title")}
              </h2>
              <p className="text-base md:text-lg text-(--text-d3) leading-relaxed mb-6">
                {t("privacy.content.howUse.text")}
              </p>

              {/* This is where the illustration wraps on desktop */}
              <div className="flex flex-col xl:flex-row gap-8 items-start">
                <ul className="flex-1 space-y-3">
                  {(
                    t("privacy.content.howUse.list") as unknown as string[]
                  ).map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="shrink-0 w-2 h-2 rounded-full bg-(--primary) mt-2.5" />
                      <span className="text-base md:text-lg text-(--text-d3) leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Embedded Illustration (visible on XL screens here, or elsewhere on smaller) */}
                <div className="hidden xl:block w-[450px] shrink-0 sticky top-24">
                  <div className="relative aspect-square w-full">
                    <Image
                      src="/images/policy.svg"
                      alt="Policy Illustration"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#2D264B] mb-6">
                {t("privacy.content.dataSecurity.title")}
              </h2>
              <p className="text-base md:text-lg text-(--text-d3) leading-relaxed mb-8">
                {t("privacy.content.dataSecurity.text")}
              </p>

              {/* Nested sections (Third Party & Changes) */}
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-(--bg-warm) border border-(--border)">
                  <h3 className="text-lg font-bold text-(--text-d1) mb-2">
                    {t("privacy.content.thirdParty.title")}
                  </h3>
                  <p className="text-base text-(--text-d3)">
                    {t("privacy.content.thirdParty.text")}
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-(--bg-warm) border border-(--border)">
                  <h3 className="text-lg font-bold text-(--text-d1) mb-2">
                    {t("privacy.content.changes.title")}
                  </h3>
                  <p className="text-base text-(--text-d3)">
                    {t("privacy.content.changes.text")}
                  </p>
                </div>
              </div>
            </div>

            {/* How We Share Your Information */}
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#2D264B] mb-6">
                {t("privacy.content.howShare.title")}
              </h2>
              <p className="text-base md:text-lg text-(--text-d3) leading-relaxed mb-6">
                {t("privacy.content.howShare.text")}
              </p>
              <ul className="space-y-4">
                {(t("privacy.content.howShare.items") as any).map(
                  (item: any, idx: number) => (
                    <li key={idx} className="flex gap-3">
                      <span className="shrink-0 w-2 h-2 rounded-full bg-(--primary) mt-2.5" />
                      <p className="text-base md:text-lg text-(--text-d3) leading-relaxed">
                        <strong className="text-(--text-d1)">
                          {item.label}:
                        </strong>{" "}
                        {item.text}
                      </p>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Your Privacy Rights */}
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#2D264B] mb-6">
                {t("privacy.content.privacyRights.title")}
              </h2>
              <p className="text-base md:text-lg text-(--text-d3) leading-relaxed mb-6">
                {t("privacy.content.privacyRights.text")}
              </p>
              <ul className="space-y-3 mb-8">
                {(
                  t("privacy.content.privacyRights.list") as unknown as string[]
                ).map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="shrink-0 w-2 h-2 rounded-full bg-(--primary) mt-2.5" />
                    <span className="text-base md:text-lg text-(--text-d3) leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="p-6 rounded-2xl bg-[#2D264B] text-white">
                <p className="text-lg font-medium opacity-90">
                  {t("privacy.content.privacyRights.footer")}
                </p>
              </div>
            </div>
          </div>

          {/* Illustration for smaller desktops only (hidden on XL where it's nested above) */}
          <div className="w-full lg:w-[400px] shrink-0 xl:hidden">
            <div className="relative aspect-square w-full">
              <Image
                src="/images/policy.svg"
                alt="Policy Illustration"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
