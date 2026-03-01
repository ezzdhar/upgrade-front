"use client";

import React from "react";
import { Star, ChevronDown, User } from "lucide-react";
import Image from "next/image";
import { useTranslation } from "@/core/i18n/hooks";

export function StudentFeedback() {
  const { t } = useTranslation("courses");

  const ratings = [
    { stars: 5, pct: 92 },
    { stars: 4, pct: 52 },
    { stars: 3, pct: 12 },
    { stars: 2, pct: 5 },
    { stars: 1, pct: 0.6 },
  ];

  return (
    <div className="bg-white border border-(--border) rounded-3xl p-8 lg:p-12 shadow-sm">
      <h2 className="text-2xl lg:text-3xl font-black text-(--text-d1) mb-12">
        {t("recorded.feedback.title")}
      </h2>

      <div className="flex flex-col lg:flex-row gap-16 items-center mb-16">
        {/* Main Score */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <span className="text-8xl font-black text-(--text-d1)">4.9</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-6 h-6 text-[#FFD130] fill-[#FFD130]" />
            ))}
          </div>
        </div>

        {/* Bars */}
        <div className="flex-1 w-full space-y-4">
          {ratings.map((r) => (
            <div key={r.stars} className="flex items-center gap-6">
              <span className="text-sm font-bold text-(--text-d1) w-14 shrink-0">
                {r.stars} {t("recorded.feedback.stars")}
              </span>
              <div className="flex-1 h-2.5 bg-(--bg-l1) rounded-full overflow-hidden">
                <div
                  className="h-full bg-(--primary) rounded-full"
                  style={{ width: `${r.pct}%` }}
                />
              </div>
              <span className="text-sm font-bold text-(--text-muted) w-12 text-end">
                {r.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-12 mb-12">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-(--bg-l1)">
                <Image
                  src="https://i.pravatar.cc/100?u=user1"
                  alt="Muhamed Nasser"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black text-(--text-d1)">
                  Muhamed Nasser
                </span>
                <span className="text-xs text-(--text-muted) font-medium italic">
                  {t("recorded.feedback.reviewedIn")} Egypt{" "}
                  {t("recorded.feedback.on")} 10 December 2026
                </span>
              </div>
            </div>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="w-4 h-4 text-[#FFD130] fill-[#FFD130]"
                />
              ))}
            </div>
          </div>
          <p className="text-lg text-(--text-d3) leading-relaxed lg:pl-16">
            High Quality sound , very light , NC is ok but not like premium
            headphones, abit tight on the head but with usage will gets more
            comfortable, best value for money for the majority of users.
          </p>
        </div>
      </div>

      <button className="w-full py-4 bg-(--bg-l1) text-(--text-d1) font-extrabold rounded-2xl hover:bg-[#F3F0FF] transition-all text-sm">
        {t("recorded.feedback.seeAll")}
      </button>
    </div>
  );
}
