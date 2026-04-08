import { apiClient } from "@/core/api/api-client";
import { FAQ, StaticContent } from "../models/content.schema";

export const contentRepo = {
  /**
   * GET /api/v1/data
   * Returns general informational content.
   */
  getContent: async (): Promise<StaticContent> => {
    const data = await apiClient<StaticContent[]>({
      endpoint: "/data",
      method: "GET",
    });
    // The API returns an array, we need the first element
    return data[0] || {};
  },

  /**
   * GET /api/v1/data/faqs
   * Returns a paginated list of FAQs.
   */
  getFaqs: async (page: number = 1): Promise<{ data: FAQ[]; paginate: any }> => {
    return apiClient<{ data: FAQ[]; paginate: any }>({
      endpoint: `/data/faqs?page=${page}`,
      method: "GET",
    });
  },
};
