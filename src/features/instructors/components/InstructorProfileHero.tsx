"use client";

import Image from "next/image";
import { Star, Users, BookOpen } from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { useParams } from "next/navigation";
import { useInstructorDetails } from "../hooks/useInstructors";

// interface StatsBoxProps {
//   icon: React.ElementType;
//   label: string;
//   value: string | number;
// }

// const StatsBox = ({ icon: Icon, label, value }: StatsBoxProps) => (
//   <div className="flex items-center gap-3 bg-[#F9F7FF] px-4 py-3 rounded-xl border border-(--border)">
//     <Icon className="w-5 h-5 text-(--primary)" />
//     <div className="flex items-center gap-1.5">
//       <span className="text-base font-bold text-(--text-d1)">{value}</span>
//       <span className="text-sm font-medium text-(--text-d3)">{label}</span>
//     </div>
//   </div>
// );

export function InstructorProfileHero() {
  const { t } = useTranslation("instructors");
  const { id } = useParams<{ id: string }>();
  const { data: instructor, isLoading } = useInstructorDetails(id);

  // const socialLinks = [
  //   { icon: Facebook, href: "#" },
  //   { icon: Github, href: "#" },
  //   { icon: Linkedin, href: "#" },
  //   { icon: Youtube, href: "#" },
  // ];

  if (isLoading) {
    return (
      <section className="bg-white border-b border-(--border)">
        <div className="container mx-auto px-4 md:px-6 py-10">
          <div className="relative rounded-3xl overflow-hidden border border-(--border) shadow-sm bg-white animate-pulse">
            <div className="h-48 md:h-72 w-full bg-gray-100" />
            <div className="px-6 md:px-12 pb-10">
              <div className="relative flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 md:-mt-20">
                <div className="w-32 h-32 md:w-44 md:h-44 rounded-full border-4 border-white bg-gray-200" />
                <div className="flex-1 space-y-4 pt-4 md:pt-0">
                  <div className="h-10 w-48 bg-gray-200 rounded-lg" />
                  <div className="h-6 w-32 bg-gray-200 rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!instructor) return null;

  return (
    <section className="bg-white">
      <div className="container mx-auto px-4 md:px-6 pt-10 pb-6">
        <div className="relative rounded-lg overflow-hidden border border-(--border) shadow-xl bg-white">
          {/* Cover Image */}
          <div className="relative h-48 md:h-64 w-full">
            <Image
              src="/images/instructor_profile.svg"
              alt="Cover"
              fill
              className="object-cover"
              priority
            />
            {/* Optional Overlay if needed for text readability, but Figma looks clean */}
          </div>

          {/* Profile Content */}
          <div className="px-6 md:px-10 pb-8">
            <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 -mt-16 md:-mt-20">
              {/* Avatar */}
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white shrink-0">
                <Image
                  src={instructor?.image || "/images/instructor-large.jpg"}
                  alt={instructor?.name || "Instructor"}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name, Title and Stats */}
              <div className="flex-1 pt-4 md:pt-24">
                <div className="flex flex-col gap-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-black text-[#2D264B] mb-1">
                      {instructor?.name}
                    </h1>
                    <p className="text-lg md:text-xl font-bold text-[#666666]">
                      {instructor?.title || "Instructor"}
                    </p>
                  </div>

                  {/* Stats Row */}
                  <div className="flex flex-wrap items-center gap-6 mt-2">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-lg bg-[#F0EEF8] flex items-center justify-center">
                        <Users className="w-5 h-5 text-[#41337A]" />
                      </div>
                      <span className="text-base font-bold text-[#666666]">
                        {instructor?.enrollments_count || 0}{" "}
                        {t("profile.students")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-lg bg-[#F0EEF8] flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-[#41337A]" />
                      </div>
                      <span className="text-base font-bold text-[#666666]">
                        {instructor?.courses_count || 0} {t("profile.courses")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-lg bg-[#F0EEF8] flex items-center justify-center">
                        <Star className="w-5 h-5 text-[#FFD130] fill-[#FFD130]" />
                      </div>
                      <span className="text-base font-bold text-[#666666]">
                        {instructor?.ratings || 0} {t("profile.rating")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
