import { useQuery } from "@tanstack/react-query";
import { contentRepo } from "../api/content.repo";
import { StaticContent } from "../models/content.schema";

/**
 * useStaticContent hook
 * Fetches all site content and returns the requested fields.
 */
export function useStaticContent<K extends keyof StaticContent>(fields?: K[]) {
  return useQuery({
    queryKey: ["static-content"],
    queryFn: () => contentRepo.getContent(),
    select: (data) => {
      if (!fields) return data;
      const result: Partial<StaticContent> = {};
      fields.forEach((field) => {
        result[field] = data[field];
      });
      return result;
    },
  });
}

/**
 * useFAQs hook
 * Fetches the paginated list of FAQs.
 */
export function useFAQs(page: number = 1) {
  return useQuery({
    queryKey: ["faqs", page],
    queryFn: () => contentRepo.getFaqs(page),
  });
}
