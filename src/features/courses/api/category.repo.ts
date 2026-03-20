import { apiClient } from "@/core/api/api-client";
import { Category, SubCategory } from "../models/category.schema";

export const categoryRepo = {
  getCategories: async (params: { page?: number; per_page?: number } = {}): Promise<Category[]> => {
    const queryParams = new URLSearchParams();
    if (params.page) queryParams.append("page", String(params.page));
    if (params.per_page) queryParams.append("per_page", String(params.per_page));

    const queryString = queryParams.toString();
    const endpoint = `/categories${queryString ? `?${queryString}` : ""}`;

    return apiClient<Category[]>({
      endpoint,
      method: "GET",
    });
  },

  getSubCategories: async (params: { parent_id: string | number; page?: number; per_page?: number }): Promise<SubCategory[]> => {
    const queryParams = new URLSearchParams();
    queryParams.append("parent_id", String(params.parent_id));
    if (params.page) queryParams.append("page", String(params.page));
    if (params.per_page) queryParams.append("per_page", String(params.per_page));

    const queryString = queryParams.toString();
    const endpoint = `/sub-categories${queryString ? `?${queryString}` : ""}`;

    return apiClient<SubCategory[]>({
      endpoint,
      method: "GET",
    });
  },
};
