import { apiClient } from "@/core/api/api-client";
import { FAQResponse } from "../models/support.schema";

export const supportRepo = {
  /**
   * GET /api/v1/data/faqs
   * Returns a paginated list of FAQs.
   */
  getFaqs: async (page: number = 1): Promise<FAQResponse> => {
    return apiClient<FAQResponse>({
      endpoint: `/data/faqs?page=${page}`,
      method: "GET",
      fullResponse: true, // We want the paginate key
    });
  },
};
