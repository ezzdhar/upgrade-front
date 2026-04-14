import { useMutation, useQueryClient } from "@tanstack/react-query";
import { courseRepo } from "../api/course.repo";
import { CheckoutInput } from "../models/course.schema";
import { toast } from "react-hot-toast";
import { useTranslation } from "@/core/i18n/hooks";

export const useCheckout = () => {
  const { t } = useTranslation("courses");
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CheckoutInput) => courseRepo.checkout(data),
    onSuccess: (_, variables) => {
      toast.success(t("details.checkout.success") || "Enrolled successfully!");
      
      // Invalidate relevant queries (enrollment status, etc.)
      queryClient.invalidateQueries({ queryKey: ["enrollment-status"] });
      queryClient.invalidateQueries({ queryKey: ["course-format", variables.course_type_id] });
    },
    onError: (error: Error) => {
      toast.error(error.message || t("details.checkout.error") || "Enrollment failed.");
    },
  });
};
