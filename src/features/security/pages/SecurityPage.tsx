import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  KeyRound,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import { Card, Badge } from "@/shared/ui";
import { LoadingSpinner } from "@/shared/components";
import { use2faStatus, useBackupCodesCount } from "@/features/security/hooks";

/* ───── Menu Item ───── */

function MenuItem({
  icon,
  label,
  description,
  right,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  description?: string;
  right?: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Card padding="p-4" onClick={onClick} className="flex items-center gap-4">
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-50 text-primary shrink-0">
        {icon}
      </div>
      <div className="flex flex-col gap-0.5 flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary font-heading">
          {label}
        </p>
        {description && (
          <p className="text-xs text-text-secondary truncate">{description}</p>
        )}
      </div>
      {right ?? <ChevronRight size={18} className="text-muted-foreground shrink-0" />}
    </Card>
  );
}

/* ───── Main Page ───── */

export default function SecurityPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: twoFaStatus, isLoading: statusLoading } = use2faStatus();
  const { data: backupCodes, isLoading: codesLoading } = useBackupCodesCount();

  const is2faEnabled = twoFaStatus?.is_enabled ?? false;

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-default hover:bg-muted transition-colors cursor-pointer"
          aria-label={t("common.back")}
        >
          <ArrowLeft size={20} className="text-text-primary" />
        </button>
        <h1 className="text-xl font-bold font-heading text-text-primary">
          {t("security.title")}
        </h1>
      </div>

      {/* Password Management */}
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider px-1">
          {t("security.changePassword", { defaultValue: "Password Management" })}
        </h2>
        <div className="flex flex-col gap-2">
          <MenuItem
            icon={<KeyRound size={20} />}
            label={t("security.changePassword")}
            description={t("security.changePasswordDesc", {
              defaultValue: "Update your current password",
            })}
            onClick={() => navigate("/change-password")}
          />
          <MenuItem
            icon={<RotateCcw size={20} />}
            label={t("security.resetPassword", { defaultValue: "Reset Password" })}
            description={t("security.resetPasswordDesc", {
              defaultValue: "Reset via email verification",
            })}
            onClick={() => navigate("/reset-password")}
          />
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider px-1">
          {t("security.twoFactor")}
        </h2>

        {statusLoading || codesLoading ? (
          <div className="flex items-center justify-center py-8">
            <LoadingSpinner size={24} />
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {/* 2FA Status */}
            <Card padding="p-4" className="flex items-center gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-50 text-primary shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div className="flex flex-col gap-1 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-text-primary font-heading">
                    {t("security.twoFactor")}
                  </p>
                  <Badge variant={is2faEnabled ? "completed" : "cancelled"}>
                    {is2faEnabled
                      ? t("security.enabled", { defaultValue: "Enabled" })
                      : t("security.disabled", { defaultValue: "Disabled" })}
                  </Badge>
                </div>
                {is2faEnabled && backupCodes && (
                  <p className="text-xs text-text-secondary">
                    {t("security.backupCodesRemaining", {
                      defaultValue: "{{count}} backup codes remaining",
                      count: backupCodes.unused_count,
                    })}
                  </p>
                )}
              </div>
            </Card>

            {/* Enable / Manage button */}
            <MenuItem
              icon={<ShieldCheck size={20} />}
              label={
                is2faEnabled
                  ? t("security.manage2fa", { defaultValue: "Manage 2FA" })
                  : t("security.enable2fa")
              }
              description={
                is2faEnabled
                  ? t("security.manage2faDesc", {
                      defaultValue: "Disable or regenerate backup codes",
                    })
                  : t("security.enable2faDesc", {
                      defaultValue: "Add an extra layer of security",
                    })
              }
              onClick={() =>
                navigate(is2faEnabled ? "/two-factor-settings" : "/two-factor-setup")
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
