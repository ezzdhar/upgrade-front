import { useQuery } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";

/**
 * Fetches details for a specific course format by its formatId.
 * The formatId comes from CourseDetail.formats[n].id
 * Used on: /courses/[slug]/recorded, /onsite, /private-live, /public-live
 */
export const useCourseFormat = (formatId: number | null | undefined) => {
  return useQuery({
    queryKey: ["course-format", formatId],
    queryFn: () => courseRepo.getCourseFormat(formatId!),
    enabled: !!formatId,
    staleTime: 5 * 60 * 1000,
  });
};
