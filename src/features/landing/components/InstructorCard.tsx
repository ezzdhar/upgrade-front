"use client";

import React from "react";
import Image from "next/image";
import { StarIcon, UserIcon } from "@/components/icons";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

interface InstructorCardProps {
  name: string;
  title: string | null;
  image: string | null;
  rating: number;
  students: number;
  courses: number;
  className?: string;
}

export function InstructorCard({
  name,
  title,
  image,
  rating,
  students,
  courses,
  className,
}: InstructorCardProps) {
  const { t } = useTranslation("home");

  return (
    <div
      className={cn(
        "group relative w-full h-[420px] rounded-2xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
    >
      {/* Background Image */}
      <Image
        src={image || "/images/instructor.jpg"}
        alt={name}
        fill
        className="object-cover object-center"
      />

      {/* specialty Badge (Placeholder or from data if available) */}
      <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 z-10">
        <div className="px-3 pb-1 bg-white/90 backdrop-blur-sm rounded-md shadow-sm">
          <span className="text-[10px] font-bold text-[#2F215A]">
            {title || t("instructors.defaultTitle") || "Instructor"}
          </span>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(42, 26, 73, 0) 25.96%, rgba(0, 0, 0, 0.5) 60.1%, #2A1A49 100%)",
        }}
      />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-5 z-10 text-white">
        <h3 className="text-xl font-bold mb-1">{name}</h3>
        <div className="flex items-center justify-between mb-3 text-white/80">
          <p className="text-xs font-medium">{title || "Instructor"}</p>
          <div className="flex items-center gap-1">
            <StarIcon className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold">{rating}</span>
          </div>
        </div>

        <div className="pt-3 border-t border-white/20 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            <UserIcon className="w-3 h-3 text-white/70" />
            <span className="text-[9px] font-medium whitespace-nowrap overflow-hidden text-ellipsis">
              {students} {t("courseCard.student")}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <UserIcon className="w-3 h-3 text-white/70" />
            <span className="text-[9px] font-medium whitespace-nowrap overflow-hidden text-ellipsis">
              {courses} {t("instructors.course")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
