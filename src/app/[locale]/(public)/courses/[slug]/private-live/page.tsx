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
import { useParams, useRouter } from "next/navigation";
import { useCourseDetail } from "@/features/courses/hooks/useCourseDetail";
import { useCourseFormat } from "@/features/courses/hooks/useCourseFormat";
import { useEnrollmentStatus } from "@/features/courses/hooks/useEnrollmentStatus";
import { OnSiteMediaSection } from "@/features/courses/components/OnSiteMediaSection";
import { ExploreMoreCourses } from "@/features/courses/components/ExploreMoreCourses";

interface PrivateLiveCoursePageProps {
  params: { slug: string };
}

export default function PrivateLiveCoursePage() {
  const { t } = useTranslation("courses");
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const slug = params.slug as string;

  const { data: courseDetail, isLoading: detailLoading } =
    useCourseDetail(slug);
  const privateLiveFormat = courseDetail?.formats.find(
    (f) => f.format === "private_live",
  );
  const { data: formatData, isLoading: formatLoading } = useCourseFormat(
    privateLiveFormat?.id,
  );
  const { data: enrollment, isLoading: enrollLoading } = useEnrollmentStatus(
    slug,
    privateLiveFormat?.id,
  );

  const isLoading = detailLoading || formatLoading || enrollLoading;

  // Real states from API
  const isEnrolled =
    enrollment?.is_enrolled ||
    formatData?.is_enrolled ||
    courseDetail?.is_enrolled ||
    false;
  const isApplied = enrollment?.is_applied ?? false;

  if (isLoading) {
    return (
      <main className="min-h-screen bg-(--bg-warm) pb-24">
        <div className="container mx-auto px-4 md:px-6 py-20 space-y-8">
          <div className="h-80 rounded-3xl bg-muted animate-pulse" />
        </div>
      </main>
    );
  }

  if (!courseDetail || !formatData) {
    return (
      <main className="min-h-screen bg-(--bg-warm) pb-24 flex items-center justify-center">
        <p className="text-red-500 text-lg font-medium">Course not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-(--bg-warm) pb-24 relative">
      <PublicLiveHero
        title={formatData.name}
        description={formatData.short_description}
        cover={courseDetail.cover}
        zoomMeetingsCount={formatData.zoom_meetings_count}
        level={formatData.level}
      />

      {/* ── View 1: Visitor / Not Applied ── */}
      {!isEnrolled && !isApplied && (
        <>
          <div className="container mx-auto px-4 md:px-6 py-20">
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-[70%] space-y-12">
                <CourseDescription
                  shortDescription={formatData.short_description}
                  whatLearn={formatData.what_learn}
                  documentsCount={formatData.attachments_count}
                />
                <InstructorProfile instructor={formatData.instructor} />
              </div>
              <div className="lg:w-[30%] space-y-8">
                <div className="sticky top-24 space-y-8">
                  <EnrollmentSidebar
                    formatData={formatData}
                    onEnroll={() => {
                      router.push(`/${locale}/profile?tab=courses`);
                    }}
                  />
                  {formatData.capacity !== undefined && (
                    <SeatsAvailability
                      capacity={formatData.capacity}
                      enrollmentsCount={formatData.enrollments_count}
                      location={formatData.location}
                      // startDate={formatData.start_date}
                      // endDate={formatData.end_date}
                    />
                  )}
                  <RecommendedPaths />
                </div>
              </div>
            </div>
          </div>
          <PrivateLiveBenefits />
          <OnSiteMediaSection
            title={t("details.recorded.publicLive.overview")}
            description={t("details.recorded.onsite.officeDesc")}
            className="bg-(--bg-warm)"
          >
            <CourseVideoPlayer poster={courseDetail.cover} />
          </OnSiteMediaSection>
          <div className="container mx-auto px-4 md:px-6 space-y-20 py-20">
            <CourseCurriculum
              formatId={privateLiveFormat!.id}
              isEnrolled={false}
            />
            <StudentFeedback
              slug={slug}
              reviewsData={courseDetail.reviews_data}
              rating={courseDetail.rating}
              isEnrolled={false}
            />
          </div>
        </>
      )}

      {/* ── View 2: Applied — awaiting approval ── */}
      {isApplied && !isEnrolled && (
        <div className="container mx-auto px-4 md:px-6 py-12 space-y-12">
          <ApplicationStatusAlert />
          <OnSiteMediaSection
            title={courseDetail.name}
            description={t("details.recorded.onsite.officeDesc")}
            className="bg-transparent p-0!"
          >
            <CourseVideoPlayer poster={courseDetail.cover} />
          </OnSiteMediaSection>
          <div className="bg-white border border-(--border) rounded-[3rem] p-8 lg:p-12 shadow-sm">
            <CourseDescription
              shortDescription={formatData.short_description}
              whatLearn={formatData.what_learn}
            />
          </div>
        </div>
      )}

      {/* ── View 3: Enrolled ── */}
      {isEnrolled && (
        <div className="space-y-0">
          <OnSiteMediaSection
            title={t("details.recorded.publicLive.overview")}
            description={t("details.recorded.onsite.officeDesc")}
            className="bg-(--bg-warm)"
          >
            <CourseVideoPlayer poster={courseDetail.cover} />
          </OnSiteMediaSection>
          <div className="container mx-auto px-4 md:px-6 space-y-20 py-20">
            <CourseCurriculum
              formatId={privateLiveFormat!.id}
              isEnrolled={true}
              showMeetingLinks={true}
            />
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-[68%]">
                <InstructorProfile instructor={formatData.instructor} />
              </div>
              <div className="lg:w-[32%]">
                <RecommendedPaths />
              </div>
            </div>
            <StudentFeedback
              slug={slug}
              reviewsData={courseDetail.reviews_data}
              rating={courseDetail.rating}
              isEnrolled={true}
            />
          </div>
        </div>
      )}

      <ExploreMoreCourses currentSlug={slug} />
    </main>
  );
}
