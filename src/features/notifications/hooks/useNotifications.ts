import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationRepo } from "../api/notification.repo";
import { notificationAdapter } from "../models/notification.adapter";
import { useProfile } from "@/features/profile/hooks/useProfile";

export const notificationKeys = {
  all: ["notifications"] as const,
  list: (params: { page?: number }) =>
    [...notificationKeys.all, "list", params] as const,
  unreadCount: () => [...notificationKeys.all, "unread-count"] as const,
};

export const useNotifications = (params?: { page?: number }) => {
  const { data: user } = useProfile();
  const isLoggedIn = !!user;

  return useQuery({
    queryKey: notificationKeys.list(params || {}),
    queryFn: async () => {
      const response = await notificationRepo.getNotifications(params);
      return {
        notifications: notificationAdapter.toNotificationList(
          response.data || [],
        ),
        paginate: response.paginate,
      };
    },
    enabled: isLoggedIn,
  });
};

export const useUnreadCount = () => {
  const { data: user } = useProfile();
  const isLoggedIn = !!user;

  return useQuery({
    queryKey: notificationKeys.unreadCount(),
    queryFn: async () => {
      const response = await notificationRepo.getUnreadCount();
      return response.count;
    },
    enabled: isLoggedIn,
    refetchInterval: 1000 * 60 * 5, // Refetch every 5 minutes
  });
};

export const useMarkAsRead = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string | number) => notificationRepo.markAsRead(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: notificationKeys.all });
    },
  });
};

export const useMarkAllAsRead = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () => notificationRepo.markAllAsRead(),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: notificationKeys.all });
    },
  });
};

export const useDeleteNotification = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string | number) =>
      notificationRepo.deleteNotification(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: notificationKeys.all });
    },
  });
};
