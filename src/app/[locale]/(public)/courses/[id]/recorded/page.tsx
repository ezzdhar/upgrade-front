"use client";

import React from "react";
import { CourseVideoPlayer } from "@/features/courses/components/CourseVideoPlayer";
import { CourseDetailsHero } from "@/features/courses/components/CourseDetailsHero";
import { CourseDescription } from "@/features/courses/components/CourseDescription";
import { CourseCurriculum } from "@/features/courses/components/CourseCurriculum";
import { InstructorProfile } from "@/features/courses/components/InstructorProfile";
import { StudentFeedback } from "@/features/courses/components/StudentFeedback";
import { EnrollmentSidebar } from "@/features/courses/components/EnrollmentSidebar";
import { EnrolledSidebar } from "@/features/courses/components/EnrolledSidebar";
import { ExploreMoreCourses } from "@/features/courses/components/ExploreMoreCourses";
import { useTranslation } from "@/core/i18n/hooks";

export default function RecordedCoursePage() {
  const { t } = useTranslation("courses");
  const [isEnrolled, setIsEnrolled] = React.useState(false);

  return (
    <main className="min-h-screen bg-(--bg-warm) pb-20 relative pt-10">
      {/* Dev Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={() => setIsEnrolled(!isEnrolled)}
          className="px-4 py-2 bg-(--primary) text-white text-xs font-bold rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          Switch to {isEnrolled ? "Visitor View" : "Enrolled View"}
        </button>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content (70%) */}
          <div className="lg:w-[68%] space-y-10">
            {/* 1. Video Section */}
            <CourseVideoPlayer />

            {!isEnrolled ? (
              <>
                {/* Visitor View Sections */}
                <div className="bg-white border border-(--border) rounded-3xl p-8 lg:p-12 shadow-sm">
                  <CourseDetailsHero showImage={false} />
                </div>
                <CourseDescription />
                <CourseCurriculum />
                <InstructorProfile />
                <StudentFeedback />
              </>
            ) : (
              <>
                {/* Enrolled View Sections */}
                <CourseCurriculum />
                <StudentFeedback />
              </>
            )}
          </div>

          {/* Sidebar (30%) */}
          <div className="lg:w-[32%]">
            <div className="sticky top-24">
              {isEnrolled ? <EnrolledSidebar /> : <EnrollmentSidebar />}
            </div>
          </div>
        </div>
      </div>

      {/* Explore More Section */}
      <ExploreMoreCourses />
    </main>
  );
}
