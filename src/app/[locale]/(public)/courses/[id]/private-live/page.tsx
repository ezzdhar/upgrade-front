"use client";

import React from "react";
import { useTranslation } from "@/core/i18n/hooks";
import { PublicLiveHero } from "@/features/courses/components/PublicLiveHero";
import { PrivateLiveBenefits } from "@/features/courses/components/PrivateLiveBenefits";
import { ApplicationStatusAlert } from "@/features/courses/components/ApplicationStatusAlert";
import { SeatsAvailability } from "@/features/courses/components/SeatsAvailability";
import { CourseVideoPlayer } from "@/features/courses/components/CourseVideoPlayer";
import { CourseCurriculum } from "@/features/courses/components/CourseCurriculum";
import { InstructorProfile } from "@/features/courses/components/InstructorProfile";
import { StudentFeedback } from "@/features/courses/components/StudentFeedback";
import { EnrollmentSidebar } from "@/features/courses/components/EnrollmentSidebar";
import { CourseDescription } from "@/features/courses/components/CourseDescription";
import { RecommendedPaths } from "@/features/courses/components/RecommendedPaths";
import { ExploreMoreCourses } from "@/features/courses/components/ExploreMoreCourses";
import { OnSiteMediaSection } from "@/features/courses/components/OnSiteMediaSection";

type ViewState = "visitor" | "applied" | "enrolled";

export default function PrivateLiveCoursePage() {
  const { t } = useTranslation("courses");
  const [view, setView] = React.useState<ViewState>("visitor");

  const toggleView = () => {
    if (view === "visitor") setView("applied");
    else if (view === "applied") setView("enrolled");
    else setView("visitor");
  };

  return (
    <main className="min-h-screen bg-(--bg-warm) pb-24 relative">
      {/* Dev Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={toggleView}
          className="px-4 py-2 bg-(--primary) text-white text-xs font-bold rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          Switch View (Current: {view})
        </button>
      </div>

      {/* 1. Hero Section */}
      <PublicLiveHero />

      {view === "visitor" && (
        <>
          <div className="container mx-auto px-4 md:px-6 py-20">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-[68%] space-y-12">
                <CourseDescription />
                <InstructorProfile />
              </div>
              <div className="lg:w-[32%] space-y-8">
                <div className="sticky top-24 space-y-8">
                  <EnrollmentSidebar />
                  <SeatsAvailability />
                  <RecommendedPaths />
                </div>
              </div>
            </div>
          </div>
          <PrivateLiveBenefits />
          <OnSiteMediaSection
            title={t("details.recorded.publicLive.overview")}
            description={t("details.onsite.officeDesc")}
            className="bg-(--bg-warm)"
          >
            <CourseVideoPlayer />
          </OnSiteMediaSection>
          <div className="container mx-auto px-4 md:px-6 space-y-20 py-20">
            <CourseCurriculum />
            <StudentFeedback />
          </div>
        </>
      )}

      {view === "applied" && (
        <div className="container mx-auto px-4 md:px-6 py-12 space-y-12">
          <ApplicationStatusAlert />

          <OnSiteMediaSection
            title="Complete Full-Stack Web Development Masterclass"
            description={t("details.onsite.officeDesc")}
            className="bg-transparent p-0!"
          >
            <CourseVideoPlayer />
          </OnSiteMediaSection>

          <div className="bg-white border border-(--border) rounded-[3rem] p-8 lg:p-12 shadow-sm">
            <CourseDescription />
          </div>
        </div>
      )}

      {view === "enrolled" && (
        <div className="space-y-0">
          <OnSiteMediaSection
            title={t("details.recorded.publicLive.overview")}
            description={t("details.onsite.officeDesc")}
            className="bg-(--bg-warm)"
          >
            <CourseVideoPlayer />
          </OnSiteMediaSection>

          <div className="container mx-auto px-4 md:px-6 space-y-20 py-20">
            <CourseCurriculum showMeetingLinks={true} />

            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-[68%]">
                <InstructorProfile />
              </div>
              <div className="lg:w-[32%]">
                <RecommendedPaths />
              </div>
            </div>

            <StudentFeedback />
          </div>
        </div>
      )}

      {/* Explore More Section */}
      <ExploreMoreCourses />
    </main>
  );
}
