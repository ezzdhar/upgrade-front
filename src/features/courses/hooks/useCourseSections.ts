import { useQuery } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";

/**
 * Fetches sections and lectures for a specific course format.
 * Used on: CourseCurriculum component
 */
export const useCourseSections = (
  formatId: number | null | undefined,
  params: { page?: number; per_page?: number } = {}
) => {
  return useQuery({
    queryKey: ["course-sections", formatId, params],
    queryFn: () => courseRepo.getCourseSections(formatId!, params),
    enabled: !!formatId,
    select: (res) => ({
      sections: res.data ?? [],
      paginate: res.paginate,
    }),
  });
};
