import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { CalendarDays, FileText, Heart, Bell } from "lucide-react";

import { Card } from "@/shared/ui";

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  to: string;
}

export function QuickActionButtons() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const actions: QuickAction[] = [
    {
      icon: <CalendarDays size={22} />,
      label: t("nav.appointments"),
      to: "/appointments",
    },
    {
      icon: <FileText size={22} />,
      label: t("profile.records", { defaultValue: "Records" }),
      to: "/records",
    },
    {
      icon: <Heart size={22} />,
      label: t("nav.favorites"),
      to: "/favorites",
    },
    {
      icon: <Bell size={22} />,
      label: t("nav.notifications"),
      to: "/notifications",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {actions.map((action) => (
        <Card
          key={action.to}
          padding="p-3"
          onClick={() => navigate(action.to)}
          className="flex flex-col items-center gap-2"
        >
          <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-50 text-primary">
            {action.icon}
          </div>
          <span className="text-xs font-medium text-text-primary text-center leading-tight">
            {action.label}
          </span>
        </Card>
      ))}
    </div>
  );
}
