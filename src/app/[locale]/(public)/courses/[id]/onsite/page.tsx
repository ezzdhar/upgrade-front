"use client";

import React from "react";
import { useTranslation } from "@/core/i18n/hooks";
import { OnSiteHero } from "@/features/courses/components/OnSiteHero";
import { OnSiteBenefits } from "@/features/courses/components/OnSiteBenefits";
import { OnSiteMediaSection } from "@/features/courses/components/OnSiteMediaSection";
import { LocationMap } from "@/features/courses/components/LocationMap";
import { SeatsAvailability } from "@/features/courses/components/SeatsAvailability";
import { CourseVideoPlayer } from "@/features/courses/components/CourseVideoPlayer";
import { CourseCurriculum } from "@/features/courses/components/CourseCurriculum";
import { InstructorProfile } from "@/features/courses/components/InstructorProfile";
import { StudentFeedback } from "@/features/courses/components/StudentFeedback";
import { EnrollmentSidebar } from "@/features/courses/components/EnrollmentSidebar";
import { CourseDescription } from "@/features/courses/components/CourseDescription";
import { RecommendedPaths } from "@/features/courses/components/RecommendedPaths";

export default function OnSiteCoursePage() {
  const { t } = useTranslation("courses");
  const [isEnrolled, setIsEnrolled] = React.useState(false);

  return (
    <main className="min-h-screen bg-(--bg-warm) pb-24 relative">
      {/* Dev Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={() => setIsEnrolled(!isEnrolled)}
          className="px-4 py-2 bg-(--primary) text-white text-xs font-bold rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          Switch to {isEnrolled ? "Visitor View" : "Enrolled View"}
        </button>
      </div>

      {/* 1. Hero Section */}
      <OnSiteHero />

      {!isEnrolled ? (
        /* Visitor View */
        <>
          <div className="container mx-auto px-4 md:px-6 py-20">
            <div className="flex flex-col lg:flex-row gap-12">
              {/* Main Content (70%) */}
              <div className="lg:w-[68%] space-y-12">
                <CourseDescription />
                <InstructorProfile />
              </div>

              {/* Sidebar (30%) */}
              <div className="lg:w-[32%] space-y-8">
                <div className="sticky top-24 space-y-8">
                  <EnrollmentSidebar />
                  <SeatsAvailability />
                  <RecommendedPaths />
                </div>
              </div>
            </div>
          </div>

          <OnSiteBenefits />

          {/* Video Overview */}
          <OnSiteMediaSection
            title={t("details.onsite.overview")}
            description={t("details.onsite.officeDesc")}
            className="bg-(--bg-warm)"
          >
            <CourseVideoPlayer />
          </OnSiteMediaSection>

          <div className="container mx-auto px-4 md:px-6 space-y-20 py-20">
            <CourseCurriculum />
            <StudentFeedback />
          </div>

          {/* Office Tour */}
          <OnSiteMediaSection
            title={t("details.onsite.officeTitle")}
            description={t("details.onsite.officeDesc")}
            className="bg-white"
          >
            <CourseVideoPlayer />
          </OnSiteMediaSection>

          {/* Location Map */}
          <OnSiteMediaSection
            title={t("details.onsite.locationTitle")}
            description={t("details.onsite.locationDesc")}
            className="bg-(--bg-warm)"
          >
            <LocationMap />
          </OnSiteMediaSection>
        </>
      ) : (
        /* Enrolled View */
        <div className="space-y-0">
          {/* Video Overview */}
          <OnSiteMediaSection
            title={t("details.onsite.overview")}
            description={t("details.onsite.officeDesc")}
            className="bg-(--bg-warm)"
          >
            <CourseVideoPlayer />
          </OnSiteMediaSection>

          <div className="container mx-auto px-4 md:px-6 space-y-20 py-20">
            <div className="bg-white border border-(--border) rounded-[3rem] p-8 lg:p-12 shadow-sm">
              <CourseDescription />
            </div>
            <CourseCurriculum />
            <InstructorProfile />
            <StudentFeedback />
          </div>

          {/* Office Tour */}
          <OnSiteMediaSection
            title={t("details.onsite.officeTitle")}
            description={t("details.onsite.officeDesc")}
            className="bg-white"
          >
            <CourseVideoPlayer />
          </OnSiteMediaSection>

          {/* Location Map */}
          <OnSiteMediaSection
            title={t("details.onsite.locationTitle")}
            description={t("details.onsite.locationDesc")}
            className="bg-(--bg-warm)"
          >
            <LocationMap />
          </OnSiteMediaSection>
        </div>
      )}
    </main>
  );
}
