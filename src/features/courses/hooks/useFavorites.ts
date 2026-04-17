import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";
import { toast } from "react-hot-toast";
import { useTranslation } from "@/core/i18n/hooks";

export function useFavorites() {
  return useQuery({
    queryKey: ["favorites"],
    queryFn: () => courseRepo.getFavorites(),
  });
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("courses");

  return useMutation({
    mutationFn: (courseSlug: string) => courseRepo.toggleFavorite(courseSlug),
    onSuccess: (res) => {
      const message =
        res.message ||
        res.messages?.[0]?.text ||
        t("details.recorded.enrollment.favoriteSuccess") ||
        "Favorites updated!";

      toast.success(message);
      // Invalidate all relevant queries to keep UI in sync
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["courseDetail"] });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to toggle favorite");
    },
  });
}
