import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  ShieldCheck,
  ShieldOff,
  KeyRound,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";

import { Button, Input, Card, Badge } from "@/shared/ui";
import { LoadingSpinner } from "@/shared/components";
import {
  use2faStatus,
  useBackupCodesCount,
  useDisable2fa,
  useRegenerateBackupCodes,
} from "@/features/security/hooks";

export default function TwoFactorSettingsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: status, isLoading: statusLoading } = use2faStatus();
  const { data: backupData, isLoading: codesLoading } = useBackupCodesCount();
  const disable2fa = useDisable2fa();
  const regenerateCodes = useRegenerateBackupCodes();

  const [disablePassword, setDisablePassword] = useState("");
  const [disableCode, setDisableCode] = useState("");
  const [regenPassword, setRegenPassword] = useState("");
  const [newBackupCodes, setNewBackupCodes] = useState<string[] | null>(null);
  const [allCopied, setAllCopied] = useState(false);

  const is2faEnabled = status?.is_enabled ?? false;

  const handleDisable = () => {
    disable2fa.mutate(
      { password: disablePassword, code: disableCode },
      {
        onSuccess: () => {
          toast.success(t("security.2faDisabled"));
          navigate("/security");
        },
        onError: (err) => {
          toast.error(err instanceof Error ? err.message : t("common.error"));
        },
      },
    );
  };

  const handleRegenerate = () => {
    regenerateCodes.mutate(regenPassword, {
      onSuccess: (data) => {
        setNewBackupCodes(data.backup_codes);
        setRegenPassword("");
        toast.success(
          t("security.backupCodesRegenerated", {
            defaultValue: "Backup codes regenerated",
          }),
        );
      },
      onError: (err) => {
        toast.error(err instanceof Error ? err.message : t("common.error"));
      },
    });
  };

  const handleCopyAll = async () => {
    if (!newBackupCodes) return;
    await navigator.clipboard.writeText(newBackupCodes.join("\n"));
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 2000);
  };

  if (statusLoading || codesLoading) {
    return (
      <div className="flex flex-col gap-6 pb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-default hover:bg-muted transition-colors cursor-pointer"
            aria-label={t("common.back")}
          >
            <ArrowLeft size={20} className="text-text-primary" />
          </button>
          <h1 className="text-xl font-bold font-heading text-text-primary">
            {t("security.twoFactor")}
          </h1>
        </div>
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size={32} />
        </div>
      </div>
    );
  }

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
          {t("security.twoFactor")}
        </h1>
      </div>

      {/* 2FA Status */}
      <Card padding="p-5" className="flex items-center gap-4">
        <div
          className={[
            "flex items-center justify-center w-12 h-12 rounded-full shrink-0",
            is2faEnabled ? "bg-success/15 text-success" : "bg-danger/15 text-danger",
          ].join(" ")}
        >
          {is2faEnabled ? <ShieldCheck size={24} /> : <ShieldOff size={24} />}
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <p className="text-base font-semibold text-text-primary font-heading">
            {t("security.twoFactor")}
          </p>
          <Badge variant={is2faEnabled ? "completed" : "cancelled"}>
            {is2faEnabled
              ? t("security.enabled", { defaultValue: "Enabled" })
              : t("security.disabled", { defaultValue: "Disabled" })}
          </Badge>
        </div>
      </Card>

      {/* Disable 2FA Section */}
      {is2faEnabled && (
        <Card padding="p-5" className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <ShieldOff size={18} className="text-danger" />
            <h2 className="text-sm font-semibold text-text-primary font-heading">
              {t("security.disable2fa")}
            </h2>
          </div>
          <p className="text-xs text-text-secondary">
            {t("security.disable2faDesc", {
              defaultValue:
                "Enter your password and a TOTP code from your authenticator app to disable two-factor authentication.",
            })}
          </p>
          <Input
            label={t("security.currentPassword")}
            type="password"
            autoComplete="current-password"
            value={disablePassword}
            onChange={(e) => setDisablePassword(e.target.value)}
          />
          <Input
            label={t("security.enterCode")}
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="000000"
            autoComplete="one-time-code"
            value={disableCode}
            onChange={(e) => setDisableCode(e.target.value)}
          />
          <Button
            variant="danger"
            fullWidth
            loading={disable2fa.isPending}
            disabled={!disablePassword || disableCode.length !== 6}
            onClick={handleDisable}
          >
            {t("security.disable2fa")}
          </Button>
        </Card>
      )}

      {/* Backup Codes Section */}
      {is2faEnabled && (
        <Card padding="p-5" className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <KeyRound size={18} className="text-primary" />
            <h2 className="text-sm font-semibold text-text-primary font-heading">
              {t("security.backupCodes", { defaultValue: "Backup Codes" })}
            </h2>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-muted">
            <span className="text-sm text-text-secondary">
              {t("security.remainingCodes", { defaultValue: "Remaining codes" })}
            </span>
            <span className="text-sm font-semibold text-text-primary">
              {backupData?.unused_count ?? 0}
            </span>
          </div>

          {/* Regenerated codes display */}
          {newBackupCodes && (
            <div className="flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                {newBackupCodes.map((bc, i) => (
                  <div
                    key={i}
                    className="px-3 py-2 rounded-xl bg-muted text-sm font-mono text-text-primary text-center"
                  >
                    {bc}
                  </div>
                ))}
              </div>
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={handleCopyAll}
                leftIcon={allCopied ? <Check size={16} /> : <Copy size={16} />}
              >
                {allCopied
                  ? t("security.copied", { defaultValue: "Copied!" })
                  : t("security.copyAll", { defaultValue: "Copy All Codes" })}
              </Button>
            </div>
          )}

          {/* Regenerate form */}
          {!newBackupCodes && (
            <>
              <p className="text-xs text-text-secondary">
                {t("security.regenerateDesc", {
                  defaultValue:
                    "Regenerating will invalidate all existing backup codes.",
                })}
              </p>
              <Input
                label={t("security.currentPassword")}
                type="password"
                autoComplete="current-password"
                value={regenPassword}
                onChange={(e) => setRegenPassword(e.target.value)}
              />
              <Button
                variant="secondary"
                fullWidth
                loading={regenerateCodes.isPending}
                disabled={!regenPassword}
                onClick={handleRegenerate}
              >
                {t("security.regenerateBackupCodes", {
                  defaultValue: "Regenerate Backup Codes",
                })}
              </Button>
            </>
          )}
        </Card>
      )}
    </div>
  );
}
