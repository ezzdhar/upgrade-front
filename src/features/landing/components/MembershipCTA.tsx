"use client";

import React from "react";
import { useTranslation } from "@/core/i18n/hooks";
import { SearchIcon } from "lucide-react";

export function MembershipCTA() {
  const { t } = useTranslation("home");

  return (
    <section className="py-24 bg-white">
      <div className="container px-4">
        <div className="bg-membership-gradient rounded-4xl p-12 md:p-20 text-center text-white shadow-2xl relative overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight">
              {t("membership.title")}
            </h2>
            <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              {t("membership.description")}
            </p>

            <div className="relative max-w-md mx-auto">
              <input
                type="email"
                placeholder={t("membership.placeholder")}
                className="w-full h-14 pl-6 pr-14 rtl:pr-6 rtl:pl-14 bg-white rounded-full text-[#1E3A8A] placeholder-[#1E3A8A]/50 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all font-medium"
              />
              <button className="absolute right-2 top-2 rtl:right-auto rtl:left-2 w-10 h-10 bg-[#2A1A49] rounded-full flex items-center justify-center hover:bg-[#1E1234] transition-colors group">
                <SearchIcon className="w-5 h-5 text-white transition-transform group-hover:scale-110" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
