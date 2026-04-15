import { useQuery } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";
import { useParams } from "next/navigation";

/**
 * Fetches sections and lectures for a specific course format.
 */
export const useCourseSections = (
  formatId: number | null | undefined,
  params: { page?: number; per_page?: number } = {},
) => {
  const { locale } = useParams();

  return useQuery({
    queryKey: ["course-sections", locale, formatId, params],
    queryFn: () => courseRepo.getCourseSections(formatId!, params),
    enabled: !!formatId,
    staleTime: 60 * 1000,
    select: (res) => ({
      sections: res.data ?? [],
      paginate: res.paginate,
    }),
  });
};
