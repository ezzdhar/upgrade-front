"use client";

import React from "react";
import { Users, MapPin } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

interface SeatsAvailabilityProps {
  capacity: number;
  enrollmentsCount: number;
  location?: string;
  startDate?: string;
  endDate?: string;
}

export function SeatsAvailability({
  capacity,
  enrollmentsCount,
  location,
  startDate,
  endDate,
}: SeatsAvailabilityProps) {
  const { t } = useTranslation("courses");

  const takenSeats = enrollmentsCount;
  const totalSeats = capacity;
  const percentage = Math.min(100, Math.round((takenSeats / totalSeats) * 100));

  return (
    <div className="bg-white border border-(--border)/60 rounded-3xl p-6 lg:p-8 shadow-xs space-y-8">
      {/* Seats Progress */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-(--text-d1)">
            {t("details.recorded.onsite.seats.title")}
          </h3>
          <div className="flex items-center gap-1 text-[11px] font-bold text-(--text-muted)">
            <span className="text-(--text-d1) font-black">{takenSeats}</span>
            <span>{t("details.recorded.onsite.seats.taken")}</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center text-[10px] font-bold text-(--text-muted) uppercase tracking-wider">
            <span>{t("details.recorded.onsite.seats.filled")}</span>
          </div>
          <div className="h-2.5 w-full bg-(--bg-warm) rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 bg-[#4ADE80] shadow-[0_0_8px_rgba(74,222,128,0.4)]"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Details List */}
      <div className="h-px w-full bg-(--border)/30" />

      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-(--bg-warm) flex items-center justify-center shrink-0 border border-(--border)/40 text-(--text-muted)">
            <Users className="w-4.5 h-4.5" />
          </div>
          <div className="flex flex-col flex-1">
            <span className="text-[10px] font-bold text-(--text-muted) uppercase tracking-tight">
              {t("details.recorded.onsite.seats.starts")}
            </span>
            <span className="text-xs font-black text-(--text-d1)">
              {startDate || "April 15, 2025"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-(--bg-warm) flex items-center justify-center shrink-0 border border-(--border)/40 text-(--text-muted)">
            <Users className="w-4.5 h-4.5" />
          </div>
          <div className="flex flex-col flex-1">
            <span className="text-[10px] font-bold text-(--text-muted) uppercase tracking-tight">
              {t("details.recorded.onsite.seats.ends")}
            </span>
            <span className="text-xs font-black text-(--text-d1)">
              {endDate || "July 15, 2025"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-(--bg-warm) flex items-center justify-center shrink-0 border border-(--border)/40 text-(--text-muted)">
            <MapPin className="w-4.5 h-4.5" />
          </div>
          <div className="flex flex-col flex-1">
            <span className="text-[10px] font-bold text-(--text-muted) uppercase tracking-tight">
              {t("details.recorded.onsite.seats.location")}
            </span>
            <span className="text-xs font-black text-(--text-d1) leading-tight">
              {location || "Online"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
