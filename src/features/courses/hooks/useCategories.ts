import { useQuery } from "@tanstack/react-query";
import { categoryRepo } from "../api/category.repo";

export const useCategories = (
  params: { page?: number; per_page?: number } = {},
) => {
  return useQuery({
    queryKey: ["categories", params],
    queryFn: () => categoryRepo.getCategories(params),
    select: (data) => data,
  });
};

export const useSubCategories = (params: {
  parent_id: string | number;
  page?: number;
  per_page?: number;
}) => {
  return useQuery({
    queryKey: ["sub-categories", params],
    queryFn: () => categoryRepo.getSubCategories(params),
    enabled: !!params.parent_id,
  });
};
