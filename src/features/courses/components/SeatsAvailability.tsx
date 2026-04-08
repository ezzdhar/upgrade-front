"use client";

import React from "react";
import { Users, MapPin } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";

interface SeatsAvailabilityProps {
  capacity: number;
  enrollmentsCount: number;
  location?: string;
}

export function SeatsAvailability({
  capacity,
  enrollmentsCount,
  location,
}: SeatsAvailabilityProps) {
  const { t } = useTranslation("courses");

  const takenSeats = enrollmentsCount;
  const totalSeats = capacity;
  const availableSeats = Math.max(0, totalSeats - takenSeats);
  const percentage = Math.min(100, Math.round((takenSeats / totalSeats) * 100));

  const barColor =
    percentage >= 90
      ? "bg-red-500"
      : percentage >= 70
        ? "bg-amber-500"
        : "bg-green-500";

  return (
    <div className="bg-white border border-(--border) rounded-3xl p-6 shadow-sm space-y-6">
      {/* Seats Progress */}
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
              {takenSeats} / {totalSeats} {t("details.onsite.seats.taken")}
            </span>
          </div>
          <div className="h-2 w-full bg-(--bg-warm) rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${barColor}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="text-xs text-(--text-muted) font-medium">
            <span className="font-black text-(--text-d1)">{availableSeats}</span>{" "}
            {t("details.onsite.seats.available") || "seats available"}
          </p>
        </div>
      </div>

      {/* Location */}
      {location && (
        <>
          <div className="h-px w-full bg-(--border)" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-(--bg-l1) flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-(--primary)" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-(--text-muted) font-bold uppercase tracking-wider">
                {t("details.onsite.seats.location")}
              </span>
              <span className="text-sm font-black text-(--text-d1)">
                {location}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
