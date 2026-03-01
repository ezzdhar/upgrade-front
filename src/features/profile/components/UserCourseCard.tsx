"use client";

import React from "react";
import Image from "next/image";
import { PlayCircle, Star } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

interface UserCourseCardProps {
  title: string;
  thumbnail: string;
  instructorName: string;
  instructorAvatar: string;
  completedVideos: number;
  totalVideos: number;
  rating: number;
  className?: string;
}

export function UserCourseCard({
  title,
  thumbnail,
  instructorName,
  instructorAvatar,
  completedVideos,
  totalVideos,
  rating,
  className,
}: UserCourseCardProps) {
  const { t } = useTranslation("profile");
  const progressPercent = (completedVideos / totalVideos) * 100;

  return (
    <div
      className={cn(
        "group flex flex-col bg-white rounded-[32px] border border-(--border) overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
        className,
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-16/10 overflow-hidden">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-4">
        <h3 className="text-lg font-black text-(--text-d1) leading-tight line-clamp-2 h-14">
          {title}
        </h3>

        {/* Progress Info */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-(--text-d3)">
            <PlayCircle className="w-5 h-5 text-(--primary)" />
            <span className="text-sm font-bold">
              {t("myCourses.progress", {
                completed: completedVideos,
                total: totalVideos,
              })}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-(--bg-warm) rounded-full overflow-hidden">
            <div
              className="h-full bg-(--primary) rounded-full transition-all duration-1000"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Footer: Instructor & Rating */}
        <div className="pt-4 border-t border-(--border) flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <div className="relative w-7 h-7 rounded-full overflow-hidden border border-(--border)">
              <Image
                src={instructorAvatar}
                alt={instructorName}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs font-bold text-(--text-d2)">
              {instructorName}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold text-(--text-d2)">
              {rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
