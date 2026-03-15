import { useTranslation } from "react-i18next";

import { Badge } from "@/shared/ui";
import { GlassCard } from "@/shared/components";
import { useAuthStore } from "@/stores/auth-store";

export function ProfileCard() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);

  if (!user) return null;

  const initials = [user.first_name, user.last_name]
    .filter(Boolean)
    .map((n) => n.charAt(0).toUpperCase())
    .join("");

  const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ");

  return (
    <GlassCard className="flex flex-col items-center gap-3 text-center">
      {/* Avatar */}
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center text-white text-2xl font-bold font-heading shadow-button overflow-hidden">
          {user.profile_image_url ? (
            <img
              src={user.profile_image_url}
              alt={fullName}
              className="w-full h-full object-cover"
            />
          ) : (
            initials
          )}
        </div>
      </div>

      {/* Name */}
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold font-heading text-text-primary">
          {fullName}
        </h2>
        <p className="text-sm text-text-secondary">{user.email}</p>
      </div>

      {/* User type badge */}
      <Badge variant="confirmed">
        {user.user_type === "doctor"
          ? t("profile.doctor", { defaultValue: "Doctor" })
          : t("profile.patient", { defaultValue: "Patient" })}
      </Badge>
    </GlassCard>
  );
}
