"use client";

import React from "react";
import { Users, Calendar, MapPin } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

export function SeatsAvailability() {
  const { t } = useTranslation("courses");

  const totalSeats = 25;
  const takenSeats = 18;
  const percentage = (takenSeats / totalSeats) * 100;

  return (
    <div className="bg-white border border-(--border) rounded-3xl p-6 shadow-sm space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-black text-(--text-d1)">
          {t("details.onsite.seats.title")}
        </h3>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-(--text-muted)">
              {t("details.onsite.seats.filled")}
            </span>
            <span className="text-(--text-d2)">
              {takenSeats} {t("details.onsite.seats.taken")}
            </span>
          </div>
          <div className="h-2 w-full bg-(--bg-warm) rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-(--border)" />

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-(--bg-l1) flex items-center justify-center">
            <Calendar className="w-4 h-4 text-(--primary)" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-(--text-muted) font-bold uppercase tracking-wider">
              {t("details.onsite.seats.starts")}
            </span>
            <span className="text-sm font-black text-(--text-d1)">
              April 15, 2025
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-(--bg-l1) flex items-center justify-center">
            <Calendar className="w-4 h-4 text-(--primary)" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-(--text-muted) font-bold uppercase tracking-wider">
              {t("details.onsite.seats.ends")}
            </span>
            <span className="text-sm font-black text-(--text-d1)">
              July 15, 2025
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-(--bg-l1) flex items-center justify-center">
            <MapPin className="w-4 h-4 text-(--primary)" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-(--text-muted) font-bold uppercase tracking-wider">
              {t("details.onsite.seats.location")}
            </span>
            <span className="text-sm font-black text-(--text-d1)">
              Cairo, Egypt
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
