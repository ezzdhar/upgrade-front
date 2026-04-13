"use client";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { BellIcon, EgyptFlagIcon, USFlagIcon } from "@/components/icons";
import {
  useNotifications,
  useUnreadCount,
  useMarkAllAsRead,
  useMarkAsRead,
} from "../hooks/useNotifications";
import { cn } from "@/core/lib/utils";
import { useTranslation } from "@/core/i18n/hooks";
import { useParams, useRouter } from "next/navigation";
import { Loader2, CheckCheck, Inbox } from "lucide-react";

export function NotificationsDropdown() {
  const { t } = useTranslation("common");
  const { locale } = useParams();
  const router = useRouter();
  const { data, isLoading } = useNotifications({ page: 1 });
  const { data: unreadCount = 0 } = useUnreadCount();
  const { mutate: markAllAsRead } = useMarkAllAsRead();
  const { mutate: markAsRead } = useMarkAsRead();

  const notifications = data?.notifications || [];

  const handleNotificationClick = (id: string | number, link?: string) => {
    markAsRead(id);
    if (link) {
      router.push(link);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative hidden sm:flex">
          <BellIcon className="w-5 h-5 text-(--text-d3)" />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white px-1">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-80 md:w-96 p-0 rounded-2xl shadow-xl border-(--border)"
      >
        <DropdownMenuLabel className="p-4 flex items-center justify-between border-b border-(--border)">
          <span className="font-black text-lg">
            {t("notifications.title") || "Notifications"}
          </span>
          {notifications.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-primary font-bold gap-1.5 hover:bg-(--p-l5)"
              onClick={(e) => {
                e.preventDefault();
                markAllAsRead();
              }}
            >
              <CheckCheck className="w-3.5 h-3.5" />
              {t("notifications.markAllRead") || "Mark all as read"}
            </Button>
          )}
        </DropdownMenuLabel>

        <div className="max-h-[400px] overflow-y-auto py-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="w-6 h-6 text-primary animate-spin" />
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-(--bg-warm) flex items-center justify-center text-(--text-muted)">
                <Inbox className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-(--text-d2)">
                {t("notifications.empty") || "No notifications yet"}
              </p>
              <p className="text-xs text-(--text-muted)">
                {t("notifications.emptyDesc") ||
                  "We'll notify you when something important happens."}
              </p>
            </div>
          ) : (
            <div className="flex flex-col">
              {notifications.map((notif) => (
                <DropdownMenuItem
                  key={notif.id}
                  className={cn(
                    "p-4 flex flex-col items-start gap-1 cursor-pointer transition-colors border-l-4 border-transparent",
                    !notif.is_read
                      ? "bg-(--p-l5)/30 border-primary"
                      : "hover:bg-(--bg-l1)",
                  )}
                  onClick={() =>
                    handleNotificationClick(notif.id, notif.data?.link)
                  }
                >
                  <div className="flex items-center justify-between w-full gap-2">
                    <span
                      className={cn(
                        "text-sm font-black",
                        !notif.is_read
                          ? "text-(--text-d1)"
                          : "text-(--text-d2)",
                      )}
                    >
                      {notif.title}
                    </span>
                    {!notif.is_read && (
                      <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-(--text-d3) leading-relaxed line-clamp-2">
                    {notif.body}
                  </p>
                  <span className="text-[10px] text-(--text-muted) font-medium mt-1">
                    {notif.created_at}
                  </span>
                </DropdownMenuItem>
              ))}
            </div>
          )}
        </div>

        <DropdownMenuSeparator className="m-0" />
        <div className="p-3">
          <Button
            variant="ghost"
            className="w-full font-bold text-sm text-(--text-d2) hover:text-primary transition-colors h-10 rounded-xl"
            onClick={() => router.push(`/${locale}/profile?tab=notifications`)}
          >
            {t("notifications.viewAll") || "View all notifications"}
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
