"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Play, Users, ArrowRight } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";
import type { Instructor } from "@/features/courses/models/course.schema";

interface InstructorProfileProps {
  instructor: Instructor;
}

export function InstructorProfile({ instructor }: InstructorProfileProps) {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  return (
    <div className="bg-white border border-(--border) rounded-3xl p-8 lg:p-12 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl lg:text-3xl font-black text-(--text-d1)">
          {t("recorded.instructor.title")}
        </h2>
        <Link
          href={`/instructors/${instructor.id}`}
          className="text-(--primary) font-bold text-sm hover:underline flex items-center gap-2"
        >
          {t("recorded.instructor.viewProfile")}
          <ArrowRight className={cn("w-4 h-4", isRtl && "rotate-180")} />
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-3xl overflow-hidden shrink-0 shadow-lg rotate-3 group hover:rotate-0 transition-transform duration-500">
          {instructor.image ? (
            <Image
              src={instructor.image}
              alt={instructor.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-(--bg-l1) flex items-center justify-center text-(--primary) font-black text-4xl">
              {instructor.name.charAt(0)}
            </div>
          )}
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-2xl font-black text-(--text-d1)">
              {instructor.name}
            </h3>
            <p className="text-(--text-muted) font-medium">
              {instructor.email}
            </p>
          </div>

          {instructor.full_phone && (
            <p className="text-sm text-(--text-d3)">{instructor.full_phone}</p>
          )}
        </div>
      </div>
    </div>
  );
}
