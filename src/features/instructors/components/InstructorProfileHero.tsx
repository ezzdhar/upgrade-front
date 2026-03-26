"use client";

import React from "react";
import Image from "next/image";
import {
  Star,
  Users,
  BookOpen,
  Facebook,
  Github,
  Linkedin,
  Youtube,
} from "lucide-react";
import { useTranslation } from "@/core/i18n/hooks";
import { useParams } from "next/navigation";
import { useInstructorDetails } from "../hooks/useInstructors";

interface StatsBoxProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
}

const StatsBox = ({ icon: Icon, label, value }: StatsBoxProps) => (
  <div className="flex items-center gap-3 bg-[#F9F7FF] px-4 py-3 rounded-xl border border-(--border)">
    <Icon className="w-5 h-5 text-(--primary)" />
    <div className="flex items-center gap-1.5">
      <span className="text-base font-bold text-(--text-d1)">{value}</span>
      <span className="text-sm font-medium text-(--text-d3)">{label}</span>
    </div>
  </div>
);

export function InstructorProfileHero() {
  const { t } = useTranslation("instructors");
  const { id } = useParams<{ id: string }>();
  const { data: instructor, isLoading } = useInstructorDetails(id);

  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Github, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Youtube, href: "#" },
  ];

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
    <section className="bg-white border-b border-(--border)">
      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="relative rounded-3xl overflow-hidden border border-(--border) shadow-sm bg-white">
          {/* Cover Image */}
          <div className="relative h-48 md:h-72 w-full">
            <Image
              src="/images/instructor-cover.jpg"
              alt="Cover"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Profile Content */}
          <div className="px-6 md:px-12 pb-10">
            <div className="relative flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 md:-mt-20">
              {/* Avatar */}
              <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white shrink-0">
                <Image
                  src={instructor?.image || "/images/instructor-large.jpg"}
                  alt={instructor?.name || "Instructor"}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name and Title */}
              <div className="flex-1 pt-4 md:pt-0">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-black text-(--text-d1) mb-2">
                      {instructor?.name}
                    </h1>
                    <p className="text-lg md:text-xl font-bold text-(--text-d3)">
                      {instructor?.title || "Instructor"}
                    </p>
                  </div>

                  {/* Social Links */}
                  <div className="flex items-center gap-3">
                    {socialLinks.map((social, idx) => (
                      <a
                        key={idx}
                        href={social.href}
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-(--border) text-(--text-d2) hover:bg-(--bg-warm) hover:text-(--primary) transition-all"
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Stats Row */}
                <div className="flex flex-wrap items-center gap-4 mt-8">
                  <StatsBox
                    icon={Users}
                    value={instructor?.enrollments_count || 0}
                    label={t("profile.students")}
                  />
                  <StatsBox
                    icon={BookOpen}
                    value={instructor?.courses_count || 0}
                    label={t("profile.courses")}
                  />
                  <StatsBox
                    icon={Star}
                    value={instructor?.ratings || 0}
                    label={t("profile.rating")}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
