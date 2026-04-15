import { useQuery } from "@tanstack/react-query";
import { categoryRepo } from "../api/category.repo";
import { useParams } from "next/navigation";

export const useCategories = (
  params: { page?: number; per_page?: number } = {},
) => {
  const { locale } = useParams();

  return useQuery({
    queryKey: ["categories", locale, params],
    queryFn: () => categoryRepo.getCategories(params),
    select: (data) => data,
  });
};

export const useSubCategories = (params: {
  parent_id: string | number;
  page?: number;
  per_page?: number;
}) => {
  const { locale } = useParams();

  return useQuery({
    queryKey: ["sub-categories", locale, params],
    queryFn: () => categoryRepo.getSubCategories(params),
    enabled: !!params.parent_id,
  });
};
