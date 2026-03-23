/* eslint-disable @typescript-eslint/no-explicit-any */
import { Notification } from "./notification.schema";

export const notificationAdapter = {
  toNotification: (data: any): Notification => {
    return {
      id: data.id,
      title: data.title || "",
      body: data.body || data.message || "",
      type: data.type || "info",
      is_read: !!data.read_at || !!data.is_read,
      read_at: data.read_at,
      created_at: data.created_at,
      data: data.data,
    };
  },

  toNotificationList: (data: any[]): Notification[] => {
    if (!Array.isArray(data)) return [];
    return data.map(notificationAdapter.toNotification);
  },
};
