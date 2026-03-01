"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UserCourseCard } from "./UserCourseCard";
import { useTranslation } from "@/core/i18n/hooks";

export function MyCoursesGrid() {
  const { t } = useTranslation("profile");

  const myCourses = [
    {
      id: 1,
      title: "Civil Engineering Fundamentals",
      thumbnail: "/images/course-1.jpg",
      instructorName: "Mohamed Nasser",
      instructorAvatar: "/images/avatar.jpg",
      completedVideos: 4,
      totalVideos: 10,
      rating: 5.0,
    },
    {
      id: 2,
      title: "Structural Analysis & Design",
      thumbnail: "/images/course-2.jpg",
      instructorName: "Mohamed Nasser",
      instructorAvatar: "/images/avatar.jpg",
      completedVideos: 8,
      totalVideos: 40,
      rating: 5.0,
    },
    {
      id: 3,
      title: "Advanced Construction Tech",
      thumbnail: "/images/course-3.jpg",
      instructorName: "Mohamed Nasser",
      instructorAvatar: "/images/avatar.jpg",
      completedVideos: 35,
      totalVideos: 50,
      rating: 5.0,
    },
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-[#2D264B] mb-2 font-inter">
              {t("myCourses.title")}
            </h2>
            <p className="text-lg text-(--text-d3) font-medium opacity-80">
              {t("myCourses.subtitle")}
            </p>
          </div>

          <Link
            href="/courses"
            className="group flex items-center gap-2 px-6 py-3 rounded-xl border border-(--border) text-(--text-d1) font-bold hover:bg-(--bg-warm) transition-all"
          >
            {t("myCourses.seeAll")}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {myCourses.map((course) => (
            <UserCourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
}
