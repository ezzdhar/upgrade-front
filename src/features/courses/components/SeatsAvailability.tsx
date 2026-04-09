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
    <div className="bg-white border border-(--border)/60 rounded-3xl p-6 shadow-xs space-y-6">
      {/* Seats Progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-black">
          <h3 className="text-sm font-black text-(--text-d1)">
            {t("details.onsite.seats.title") || "Number of students"}
          </h3>
          <span className="text-(--text-muted) flex items-center gap-1">
            <span className="text-(--text-d1)">{takenSeats} of {totalSeats}</span>
            <span>{t("details.onsite.seats.taken") || "Taken"}</span>
          </span>
        </div>

        <div className="space-y-2">
          <div className="h-2 w-full bg-(--bg-warm) rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 bg-[#4ADE80]"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-bold text-(--text-muted)">
            <span>{t("details.onsite.seats.filled") || "Seats Filled"}</span>
          </div>
        </div>
      </div>

      {/* Details List */}
      <div className="h-px w-full bg-(--border)/40" />
      
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-(--bg-warm) flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 text-(--text-muted)" />
          </div>
          <div className="flex items-center justify-between flex-1">
            <span className="text-xs font-bold text-(--text-d2)">
              {t("details.onsite.seats.starts") || "Course Starts"}
            </span>
            <span className="text-xs font-black text-(--text-d1)">
              {startDate || "April 15, 2025"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-(--bg-warm) flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 text-(--text-muted)" />
          </div>
          <div className="flex items-center justify-between flex-1">
            <span className="text-xs font-bold text-(--text-d2)">
              {t("details.onsite.seats.ends") || "Course Ends"}
            </span>
            <span className="text-xs font-black text-(--text-d1)">
              {endDate || "July 15, 2025"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-(--bg-warm) flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-(--text-muted)" />
          </div>
          <div className="flex items-center justify-between flex-1">
            <span className="text-xs font-bold text-(--text-d2)">
              {t("details.onsite.seats.location") || "location"}
            </span>
            <span className="text-xs font-black text-(--text-d1)">
              {location || "Online"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
