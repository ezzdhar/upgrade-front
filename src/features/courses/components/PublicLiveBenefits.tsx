"use client";

import React from "react";
import { TrendingUp, ShieldCheck, Globe, ListChecks } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

export function PublicLiveBenefits() {
  const { t } = useTranslation("courses");

  const benefits = [
    {
      icon: TrendingUp,
      title: t("details.recorded.publicLive.benefits.growth.title"),
      desc: t("details.recorded.publicLive.benefits.growth.desc"),
    },
    {
      icon: ShieldCheck,
      title: t("details.recorded.publicLive.benefits.confidence.title"),
      desc: t("details.recorded.publicLive.benefits.confidence.desc"),
    },
    {
      icon: Globe,
      title: t("details.recorded.publicLive.benefits.exposure.title"),
      desc: t("details.recorded.publicLive.benefits.exposure.desc"),
    },
    {
      icon: ListChecks,
      title: t("details.recorded.publicLive.benefits.accountability.title"),
      desc: t("details.recorded.publicLive.benefits.accountability.desc"),
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-black text-(--text-d1)">
            {t("details.recorded.publicLive.benefits.title")}
          </h2>
          <p className="text-lg text-(--text-muted) font-medium">
            {t("details.recorded.publicLive.benefits.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="group p-8 bg-(--bg-warm) border border-(--border) rounded-4xl hover:bg-(--primary) transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-(--primary)/20"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
                <benefit.icon className="w-6 h-6 text-(--primary)" />
              </div>
              <h3 className="text-xl font-black text-(--text-d1) mb-4 group-hover:text-white transition-colors">
                {benefit.title}
              </h3>
              <p className="text-(--text-d3) leading-relaxed font-medium group-hover:text-white/80 transition-colors">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
