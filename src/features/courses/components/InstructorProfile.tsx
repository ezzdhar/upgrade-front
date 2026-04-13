"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, PlayCircle, Users, ArrowRight, UserCheck } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { cn } from "@/core/lib/utils";
import type { Instructor } from "@/features/courses/models/course.schema";

interface InstructorProfileProps {
  instructor: Instructor;
}

export function InstructorProfile({ instructor }: InstructorProfileProps) {
  const { t, i18n } = useTranslation("courses");
  const isRtl = i18n.language === "ar";

  // Mock stats since they are not in the main schema yet
  const stats = [
    {
      icon: <Star className="w-4 h-4 text-[#FFD130] fill-[#FFD130]" />,
      label: "4.9",
      sub: t("details.recorded.instructor.rating") || "Instructor Rating",
    },
    {
      icon: <PlayCircle className="w-4 h-4 text-(--primary)" />,
      label: "12",
      sub: t("details.recorded.instructor.courses") || "Courses",
    },
    {
      icon: <Users className="w-4 h-4 text-(--primary)" />,
      label: "60",
      sub: t("details.recorded.instructor.students") || "Students",
    },
  ];

  return (
    <div className="bg-white border border-(--border)/60 rounded-3xl p-8 lg:p-10 shadow-xs space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-(--text-d1)">
          {t("details.recorded.instructor.title")}
        </h2>
        <Link
          href={`/instructors/${instructor.id}`}
          className="text-(--primary) font-bold text-sm hover:underline flex items-center gap-2 group transition-all"
        >
          {t("details.recorded.instructor.viewProfile")}
          <ArrowRight
            className={cn(
              "w-4 h-4 transition-transform group-hover:translate-x-1",
              isRtl && "rotate-180 group-hover:-translate-x-1",
            )}
          />
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Avatar */}
        <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 shadow-md group border border-(--border)/40">
          {instructor.image ? (
            <Image
              src={instructor.image}
              alt={instructor.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-(--bg-warm) flex items-center justify-center text-(--primary) font-black text-3xl">
              {instructor.name.charAt(0)}
            </div>
          )}
        </div>

        <div className="flex-1 space-y-5">
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-(--text-d1)">
              {instructor.name}
            </h3>
            {/* TODO: Bind to instructor.title from API when available */}
            <p className="text-sm font-bold text-(--text-muted)">
              UI UX Designer & Graphic Designer
            </p>
          </div>

          {/* Stats Bar */}
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <div className="shrink-0">{stat.icon}</div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-black text-(--text-d1)">
                    {stat.label}
                  </span>
                  <span className="text-xs text-(--text-muted) font-bold">
                    {stat.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bio */}
          {/* TODO: Bind to instructor.bio from API when available */}
          <p className="text-sm text-(--text-d3) leading-relaxed max-w-4xl font-medium">
            Master the art of full-stack development with this comprehensive course. Learn HTML, CSS, JavaScript, React, Node.js, MongoDB, and more. Build real-world projects and gain the skills needed to become a professional web developer.
          </p>
        </div>
      </div>
    </div>
  );
}
