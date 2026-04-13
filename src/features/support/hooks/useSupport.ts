import { useQuery } from "@tanstack/react-query";
import { supportRepo } from "../api/support.repo";

/**
 * useFAQs hook
 * Fetches the paginated list of FAQs from the support repository.
 */
export function useFAQs(page: number = 1) {
  return useQuery({
    queryKey: ["faqs", page],
    queryFn: () => supportRepo.getFaqs(page),
  });
}
