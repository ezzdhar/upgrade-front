"use client";

import React from "react";
import { CourseCard } from "@/features/landing/components/CourseCard";
import { useTranslation } from "@/core/i18n/hooks";

const MOCK_COURSES = [
  {
    id: 1,
    title: "Civil Engineering Fundamentals",
    description: "Learn the basics of structures, materials, and construction.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Muhamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "500",
    rating: "5.0",
  },
  {
    id: 2,
    title: "Advanced UI/UX Design Masterclass",
    description: "Master the art of user interface and experience design.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Muhamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "1.2k",
    rating: "4.9",
  },
  {
    id: 3,
    title: "Graphic Design Principles",
    description: "Understand the core concepts of visual communication.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Muhamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "850",
    rating: "4.8",
  },
  {
    id: 4,
    title: "Interior Design Essentials",
    description: "Create beautiful and functional indoor spaces.",
    thumbnail: "/images/thumbnail.svg",
    instructorName: "Muhamed Nasser",
    instructorAvatar: "/images/profile.svg",
    studentsCount: "320",
    rating: "4.7",
  },
];

export function InstructorCourses() {
  const { t } = useTranslation("instructors");

  return (
    <section className="py-16 bg-(--bg-warm)">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-10 text-center md:text-start">
          <h2 className="text-3xl md:text-4xl font-black text-(--text-d1) mb-3">
            {t("profile.myCourses.title")}
          </h2>
          <p className="text-lg text-(--text-d3)">
            {t("profile.myCourses.subtitle")}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_COURSES.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
}
