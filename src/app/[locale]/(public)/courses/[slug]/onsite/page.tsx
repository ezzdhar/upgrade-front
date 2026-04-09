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
import { useParams } from "next/navigation";
import { useCourseDetail } from "@/features/courses/hooks/useCourseDetail";
import { useCourseFormat } from "@/features/courses/hooks/useCourseFormat";
import { useEnrollmentStatus } from "@/features/courses/hooks/useEnrollmentStatus";

export default function OnSiteCoursePage() {
  const { t } = useTranslation("courses");
  const params = useParams();
  const slug = params.slug as string;

  const [activeVideoUrl, setActiveVideoUrl] = React.useState<string | null>(
    null,
  );

  const { data: courseDetail, isLoading: detailLoading } =
    useCourseDetail(slug);
  const onsiteFormat = courseDetail?.formats.find((f) => f.format === "onsite");
  const { data: formatData, isLoading: formatLoading } = useCourseFormat(
    onsiteFormat?.id,
  );
  console.log(formatData);
  const { data: enrollment, isLoading: enrollLoading } = useEnrollmentStatus(
    slug,
    onsiteFormat?.id,
  );

  const isLoading = detailLoading || formatLoading || enrollLoading;
  const isEnrolled = enrollment?.is_enrolled ?? false;

  if (isLoading) {
    return (
      <main className="min-h-screen bg-(--bg-warm) pb-24">
        <div className="container mx-auto px-4 md:px-6 py-20 space-y-8">
          <div className="h-80 rounded-3xl bg-muted animate-pulse" />
          <div className="h-64 rounded-3xl bg-muted animate-pulse" />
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
      <OnSiteHero
        title={formatData.name}
        description={formatData.short_description}
        cover={courseDetail.cover}
        location={formatData.location}
        level={formatData.level}
      />

      {!isEnrolled ? (
        /* ── Visitor / Not Enrolled ── */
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
                    onEnroll={() => {}}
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

          <OnSiteBenefits />

          <OnSiteMediaSection
            title={t("details.onsite.overview")}
            description={t("details.onsite.officeDesc")}
            className="bg-(--bg-warm)"
          >
            <CourseVideoPlayer poster={courseDetail.cover} />
          </OnSiteMediaSection>

          <div className="container mx-auto px-4 md:px-6 space-y-20 py-20">
            <CourseCurriculum
              formatId={onsiteFormat!.id}
              isEnrolled={false}
              activeVideoUrl={activeVideoUrl}
              onVideoSelect={setActiveVideoUrl}
            />
            <StudentFeedback
              slug={slug}
              reviewsData={courseDetail.reviews_data}
              rating={courseDetail.rating}
              isEnrolled={false}
            />
          </div>

          {formatData.location && (
            <OnSiteMediaSection
              title={t("details.onsite.locationTitle")}
              description={formatData.location}
              className="bg-(--bg-warm)"
            >
              <LocationMap />
            </OnSiteMediaSection>
          )}
        </>
      ) : (
        /* ── Enrolled View ── */
        <div className="space-y-0">
          <OnSiteMediaSection
            title={t("details.onsite.overview")}
            description={t("details.onsite.officeDesc")}
            className="bg-(--bg-warm)"
          >
            <CourseVideoPlayer poster={courseDetail.cover} />
          </OnSiteMediaSection>

          <div className="container mx-auto px-4 md:px-6 space-y-20 py-20">
            <div className="bg-white border border-(--border) rounded-[3rem] p-8 lg:p-12 shadow-sm">
              <CourseDescription
                shortDescription={formatData.short_description}
                whatLearn={formatData.what_learn}
              />
            </div>
            <CourseCurriculum
              formatId={onsiteFormat!.id}
              isEnrolled={true}
              activeVideoUrl={activeVideoUrl}
              onVideoSelect={setActiveVideoUrl}
            />
            <InstructorProfile instructor={formatData.instructor} />
            <StudentFeedback
              slug={slug}
              reviewsData={courseDetail.reviews_data}
              rating={courseDetail.rating}
              isEnrolled={true}
            />
          </div>

          {formatData.location && (
            <OnSiteMediaSection
              title={t("details.onsite.locationTitle")}
              description={formatData.location}
              className="bg-(--bg-warm)"
            >
              <LocationMap />
            </OnSiteMediaSection>
          )}
        </div>
      )}
    </main>
  );
}
