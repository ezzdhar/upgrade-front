import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";
import { toast } from "react-hot-toast";

export function useFavorites() {
  return useQuery({
    queryKey: ["favorites"],
    queryFn: () => courseRepo.getFavorites(),
  });
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (courseSlug: string) => courseRepo.toggleFavorite(courseSlug),
    onSuccess: (_, slug) => {
      // Invalidate all relevant queries to keep UI in sync
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["courseDetail", slug] });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to toggle favorite");
    },
  });
}
