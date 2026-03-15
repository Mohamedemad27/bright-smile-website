import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  MessageCircle,
  ShieldCheck,
  Info,
  CheckCheck,
} from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";

import { Button } from "@/shared/ui";
import { LoadingSpinner, EmptyState } from "@/shared/components";
import {
  useNotifications,
  useMarkRead,
  useMarkAllRead,
} from "@/features/notifications/hooks";
import type { Notification } from "@/features/notifications/types";

/* ───── Icon by type ───── */

function notificationIcon(type: string) {
  switch (type) {
    case "appointment":
      return <CalendarDays size={18} />;
    case "message":
    case "chat":
      return <MessageCircle size={18} />;
    case "security":
      return <ShieldCheck size={18} />;
    default:
      return <Info size={18} />;
  }
}

/* ───── Notification Row ───── */

function NotificationRow({
  notification,
  onRead,
}: {
  notification: Notification;
  onRead: (id: string) => void;
}) {
  const timeAgo = formatDistanceToNow(parseISO(notification.created_at), {
    addSuffix: true,
  });

  return (
    <button
      onClick={() => !notification.is_read && onRead(notification.id)}
      className={[
        "flex items-start gap-3 p-4 rounded-2xl transition-colors w-full text-start cursor-pointer",
        notification.is_read
          ? "bg-surface"
          : "bg-primary-50/50 hover:bg-primary-50",
      ].join(" ")}
    >
      {/* Icon */}
      <div
        className={[
          "flex items-center justify-center w-10 h-10 rounded-full shrink-0",
          notification.is_read
            ? "bg-muted text-muted-foreground"
            : "bg-primary-50 text-primary",
        ].join(" ")}
      >
        {notificationIcon(notification.type)}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1 flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p
            className={[
              "text-sm font-heading truncate",
              notification.is_read
                ? "font-medium text-text-secondary"
                : "font-semibold text-text-primary",
            ].join(" ")}
          >
            {notification.title}
          </p>
          {!notification.is_read && (
            <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
          )}
        </div>
        <p className="text-xs text-text-secondary line-clamp-2">
          {notification.message}
        </p>
        <p className="text-xs text-muted-foreground">{timeAgo}</p>
      </div>
    </button>
  );
}

/* ───── Main Page ───── */

export default function NotificationsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: notifications, isLoading } = useNotifications();
  const markRead = useMarkRead();
  const markAllRead = useMarkAllRead();

  const unreadCount =
    notifications?.filter((n) => !n.is_read).length ?? 0;

  const handleMarkRead = (id: string) => {
    markRead.mutate(id);
  };

  const handleMarkAllRead = () => {
    markAllRead.mutate();
  };

  return (
    <div className="flex flex-col gap-4 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-default hover:bg-muted transition-colors cursor-pointer"
            aria-label={t("common.back")}
          >
            <ArrowLeft size={20} className="text-text-primary" />
          </button>
          <h1 className="text-xl font-bold font-heading text-text-primary">
            {t("notifications.title")}
          </h1>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<CheckCheck size={16} />}
            onClick={handleMarkAllRead}
            loading={markAllRead.isPending}
          >
            {t("notifications.markAllRead")}
          </Button>
        )}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size={28} />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && (!notifications || notifications.length === 0) && (
        <EmptyState
          icon={<Bell size={28} />}
          title={t("notifications.empty")}
          description={t("notifications.emptySubtitle")}
        />
      )}

      {/* Notification list */}
      {!isLoading && notifications && notifications.length > 0 && (
        <div className="flex flex-col gap-1">
          {notifications.map((notification) => (
            <NotificationRow
              key={notification.id}
              notification={notification}
              onRead={handleMarkRead}
            />
          ))}
        </div>
      )}
    </div>
  );
}
