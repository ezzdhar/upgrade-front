import { apiClient } from "@/core/api/api-client";
import { BannerListResponse } from "../models/banner.schema";

export const bannerRepo = {
  getBanners: async (): Promise<BannerListResponse> => {
    return apiClient({
      endpoint: "/banners",
      method: "GET",
      fullResponse: true,
    });
  },
};
