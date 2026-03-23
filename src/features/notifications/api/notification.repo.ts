import { apiClient } from "@/core/api/api-client";
import { Notification, UnreadCountResponse } from "../models/notification.schema";

export const notificationRepo = {
  getNotifications: async (params?: { page?: number }): Promise<{ notifications: Notification[], paginate: { per_page: number, current_page: number, last_page: number } }> => {
    let endpoint = "/notifications";
    if (params?.page) {
      endpoint += `?page=${params.page}`;
    }
    const response = await apiClient({
      endpoint,
      method: "GET",
    });
    return response;
  },

  getUnreadCount: async (): Promise<UnreadCountResponse> => {
    return apiClient({
      endpoint: "/notifications/unread/count",
      method: "GET",
    });
  },

  markAsRead: async (notificationId: string | number): Promise<void> => {
    await apiClient({
      endpoint: `/notifications/read?notification_id=${notificationId}`,
      method: "PUT",
    });
  },

  markAllAsRead: async (): Promise<void> => {
    await apiClient({
      endpoint: "/notifications/read-all",
      method: "PUT",
    });
  },

  deleteNotification: async (notificationId: string | number): Promise<void> => {
    await apiClient({
      endpoint: `/notifications/delete?notification_id=${notificationId}`,
      method: "DELETE",
    });
  },
};
