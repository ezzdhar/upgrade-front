import { useQuery } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";

/**
 * Fetches sections and lectures for a specific course format.
 */
export const useCourseSections = (
  formatId: number | null | undefined,
  params: { page?: number; per_page?: number } = {},
) => {
  return useQuery({
    queryKey: ["course-sections", formatId, params],
    queryFn: () => courseRepo.getCourseSections(formatId!, params),
    enabled: !!formatId,
    staleTime: 5 * 60 * 1000,
    select: (res) => ({
      sections: res.data ?? [],
      paginate: res.paginate,
    }),
  });
};
