"use client";

import React from "react";
import Image from "next/image";
import { StarIcon, UserIcon } from "@/components/icons";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";

import Link from "next/link";
import { useParams } from "next/navigation";

interface InstructorCardProps {
  id?: string | number;
  name: string;
  title: string | null;
  image: string | null;
  rating: number;
  students: number;
  courses: number;
  className?: string;
}

export function InstructorCard({
  id,
  name,
  title,
  image,
  rating,
  students,
  courses,
  className,
}: InstructorCardProps) {
  const { t } = useTranslation("home");
  const params = useParams();
  const locale = params.locale as string;

  const CardContent = (
    <div
      className={cn(
        "group relative w-full h-[420px] rounded-3xl overflow-hidden shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-2",
        className,
      )}
    >
      {/* Background Image */}
      <Image
        src={image || "/images/instructor.jpg"}
        alt={name}
        fill
        className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
      />

      {/* specialty Badge */}
      <div className="absolute top-5 left-5 rtl:left-auto rtl:right-5 z-10">
        <div className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-xl shadow-sm border border-white/20">
          <span className="text-[11px] font-bold text-(--primary) tracking-wide uppercase">
            {title || t("instructors.defaultTitle") || "Instructor"}
          </span>
        </div>
      </div>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-0 transition-opacity duration-300 opacity-80 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(180deg, rgba(42, 26, 73, 0) 30%, rgba(42, 26, 73, 0.4) 60%, #1a1133 100%)",
        }}
      />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 z-10 text-white transform transition-transform duration-300">
        <h3 className="text-2xl font-bold mb-1.5 group-hover:text-[#FFD130] transition-colors">{name}</h3>
        <div className="flex items-center justify-between mb-4 text-white/90">
          <p className="text-sm font-medium opacity-80">{title || "Instructor"}</p>
          <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg backdrop-blur-sm">
            <StarIcon className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-sm font-bold">{rating}</span>
          </div>
        </div>

        <div className="pt-4 border-t border-white/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
              <UserIcon className="w-3.5 h-3.5 text-white/80" />
            </div>
            <span className="text-xs font-semibold">
              {students} {t("courseCard.student")}
            </span>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
              <UserIcon className="w-3.5 h-3.5 text-white/80" />
            </div>
            <span className="text-xs font-semibold">
              {courses} {t("instructors.course")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  if (id) {
    return (
      <Link href={`/${locale}/instructors/${id}`} className="block">
        {CardContent}
      </Link>
    );
  }

  return CardContent;
}
