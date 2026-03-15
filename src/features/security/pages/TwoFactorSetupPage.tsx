import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { ArrowLeft, Copy, Check, ShieldCheck } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

import { Button, Input, Card } from "@/shared/ui";
import { LoadingSpinner } from "@/shared/components";
import { useSetup2fa, useVerifySetup2fa } from "@/features/security/hooks";

export default function TwoFactorSetupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const setup2fa = useSetup2fa();
  const verifySetup = useVerifySetup2fa();

  const [code, setCode] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[] | null>(null);
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [allCopied, setAllCopied] = useState(false);

  // Initiate 2FA setup on mount
  useEffect(() => {
    setup2fa.mutate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const provisioningUri = setup2fa.data?.qr_code ?? "";
  const secret = setup2fa.data?.secret ?? "";

  const handleCopySecret = async () => {
    await navigator.clipboard.writeText(secret);
    setCopiedSecret(true);
    setTimeout(() => setCopiedSecret(false), 2000);
  };

  const handleCopyCode = async (code: string, index: number) => {
    await navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyAll = async () => {
    if (!backupCodes) return;
    await navigator.clipboard.writeText(backupCodes.join("\n"));
    setAllCopied(true);
    toast.success(
      t("security.backupCodesCopied", {
        defaultValue: "All backup codes copied",
      }),
    );
    setTimeout(() => setAllCopied(false), 2000);
  };

  const handleVerify = () => {
    verifySetup.mutate(code, {
      onSuccess: (data) => {
        setBackupCodes(data.backup_codes);
        toast.success(t("security.2faEnabled"));
      },
      onError: (err) => {
        toast.error(err instanceof Error ? err.message : t("common.error"));
      },
    });
  };

  // Loading state while setup API responds
  if (setup2fa.isPending) {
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
            {t("security.enable2fa")}
          </h1>
        </div>
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size={32} />
        </div>
      </div>
    );
  }

  // After verification — show backup codes
  if (backupCodes) {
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
            {t("security.enable2fa")}
          </h1>
        </div>

        {/* Success icon */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-success/15 text-success">
            <ShieldCheck size={32} />
          </div>
          <p className="text-base font-semibold text-text-primary font-heading text-center">
            {t("security.2faEnabled")}
          </p>
          <p className="text-sm text-text-secondary text-center max-w-xs">
            {t("security.saveBackupCodes", {
              defaultValue:
                "Save these backup codes in a safe place. You can use them to access your account if you lose your authenticator.",
            })}
          </p>
        </div>

        {/* Backup codes grid */}
        <Card padding="p-4" className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2">
            {backupCodes.map((bc, i) => (
              <button
                key={i}
                onClick={() => handleCopyCode(bc, i)}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-muted text-sm font-mono text-text-primary hover:bg-primary-50 transition-colors cursor-pointer"
              >
                <span>{bc}</span>
                {copiedIndex === i ? (
                  <Check size={14} className="text-success shrink-0" />
                ) : (
                  <Copy size={14} className="text-muted-foreground shrink-0" />
                )}
              </button>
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
        </Card>

        {/* Done */}
        <Button fullWidth onClick={() => navigate("/security")}>
          {t("security.done", { defaultValue: "Done" })}
        </Button>
      </div>
    );
  }

  // QR + verification step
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
          {t("security.enable2fa")}
        </h1>
      </div>

      {/* QR Code */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-text-secondary text-center">
          {t("security.scanQr")}
        </p>
        <div className="p-4 bg-white rounded-2xl shadow-card">
          <QRCodeSVG value={provisioningUri} size={200} />
        </div>
      </div>

      {/* Secret key */}
      <Card padding="p-4" className="flex flex-col gap-2">
        <p className="text-xs text-text-secondary">
          {t("security.manualEntry", {
            defaultValue: "Or enter this key manually:",
          })}
        </p>
        <div className="flex items-center gap-2">
          <code className="flex-1 text-sm font-mono text-text-primary bg-muted px-3 py-2 rounded-xl break-all">
            {secret}
          </code>
          <button
            onClick={handleCopySecret}
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-muted hover:bg-primary-50 text-muted-foreground hover:text-primary transition-colors cursor-pointer shrink-0"
            aria-label={t("security.copySecret", {
              defaultValue: "Copy secret key",
            })}
          >
            {copiedSecret ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </Card>

      {/* Verification code input */}
      <div className="flex flex-col gap-3">
        <Input
          label={t("security.enterCode")}
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="000000"
          autoComplete="one-time-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <Button
          fullWidth
          onClick={handleVerify}
          loading={verifySetup.isPending}
          disabled={code.length !== 6}
        >
          {t("security.verify", { defaultValue: "Verify & Enable" })}
        </Button>
      </div>
    </div>
  );
}
