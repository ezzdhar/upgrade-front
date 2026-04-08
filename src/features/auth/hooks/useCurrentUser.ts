import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authRepo } from "../api/auth.repo";
import { cookies } from "@/core/lib/cookies";
import { toast } from "react-hot-toast";
import { useTranslation } from "@/core/i18n/hooks";

const AUTH_QUERY_KEY = ["current-user"] as const;

/**
 * Returns the current authenticated user.
 * - Returns `null` if no token is present (visitor).
 * - Auto-refetches when the window regains focus.
 */
export const useCurrentUser = () => {
  const token = typeof window !== "undefined" ? cookies.get("auth_token") : undefined;

  return useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: () => authRepo.getProfile(),
    enabled: !!token,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,              // don't retry on 401
  });
};

/**
 * Simple boolean hook — is the user logged in?
 */
export const useIsAuthenticated = (): boolean => {
  const { data, isSuccess } = useCurrentUser();
  return isSuccess && !!data;
};

/**
 * Logs out the current user, clears cookie, invalidates query cache.
 */
export const useLogout = () => {
  const queryClient = useQueryClient();
  const { t } = useTranslation("common");

  return useMutation({
    mutationFn: () => authRepo.logout(),
    onSuccess: () => {
      cookies.remove("auth_token");
      queryClient.clear();
      toast.success(t("auth.logout_success") || "Logged out successfully");
      // Redirect to home
      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    },
    onError: () => {
      // Force logout on client even if API fails
      cookies.remove("auth_token");
      queryClient.clear();
      if (typeof window !== "undefined") {
        window.location.href = "/";
      }
    },
  });
};
