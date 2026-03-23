import { z } from "zod";

export const notificationSchema = z.object({
  id: z.string().or(z.number()),
  title: z.string(),
  body: z.string().optional(),
  message: z.string().optional(),
  type: z.string().optional(),
  is_read: z.boolean().or(z.number()).optional(),
  read_at: z.string().nullable().optional(),
  created_at: z.string(),
  data: z.any().optional(),
});

export type Notification = z.infer<typeof notificationSchema>;

export interface NotificationResponse {
  notifications: Notification[];
  unread_count: number;
}

export interface UnreadCountResponse {
  count: number;
}
