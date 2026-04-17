"use client";

import React from "react";
import Image from "next/image";
import { StarIcon, UserIcon } from "@/components/icons";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useToggleFavorite } from "@/features/courses/hooks/useFavorites";
import { Heart } from "lucide-react";

interface CourseCardProps {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  instructorName: string;
  instructorAvatar: string;
  studentsCount: string;
  rating: string;
  slug: string;
  isFavorite?: boolean;
  hideInstructor?: boolean;
  hideStudents?: boolean;
  className?: string;
}

export function CourseCard({
  id,
  title,
  description,
  thumbnail,
  instructorName,
  instructorAvatar,
  studentsCount,
  rating,
  slug,
  isFavorite = false,
  hideInstructor = false,
  hideStudents = false,
  className,
}: CourseCardProps) {
  const { t } = useTranslation("home");
  const { locale } = useParams();
  const { mutate: toggleFavorite, isPending } = useToggleFavorite();

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(slug);
  };

  return (
    <Link
      href={`/${locale}/courses/${slug}`}
      data-id={id}
      className={cn(
        "group flex flex-col bg-white rounded-2xl border border-(--border) overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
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

        {/* Favorite Toggle */}
        <button
          onClick={handleToggleFavorite}
          disabled={isPending}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-(--border) shadow-sm transition-all hover:bg-white hover:scale-110 z-10"
        >
          <Heart
            className={cn(
              "w-4 h-4 transition-colors",
              isFavorite
                ? "fill-red-500 text-red-500"
                : "text-(--text-muted) hover:text-red-500",
            )}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col p-5 gap-3">
        <h3 className="text-xl font-bold text-(--text-d1) leading-tight line-clamp-2 min-h-14">
          {title}
        </h3>
        <p className="text-sm text-(--text-d3) line-clamp-2 leading-relaxed">
          {description}
        </p>

        {/* Stats Row 1: Students */}
        {!hideStudents && (
          <div className="flex items-center gap-1.5 text-(--text-muted) mt-1">
            <UserIcon className="w-4 h-4" />
            <span className="text-xs font-medium">
              {studentsCount} {t("courseCard.student")}
            </span>
          </div>
        )}

        {/* Separator / Spacer */}
        <div className="hidden h-px bg-(--border) w-full my-1 opacity-50" />

        {/* Bottom Row: Instructor & Rating */}
        <div className="flex items-center justify-between mt-auto">
          {!hideInstructor && (
            <div className="flex items-center gap-2">
              <div className="relative w-7 h-7 rounded-full overflow-hidden border border-(--border) bg-(--bg-l1)">
                <Image
                  src={instructorAvatar}
                  alt={instructorName}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-xs font-medium text-(--text-d2)">
                {instructorName}
              </span>
            </div>
          )}

          <div className="flex items-center gap-1">
            <StarIcon className="w-3.5 h-3.5 text-[#FFD130] fill-[#FFD130]" />
            <span className="text-xs font-medium text-(--text-d2)">
              {rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
