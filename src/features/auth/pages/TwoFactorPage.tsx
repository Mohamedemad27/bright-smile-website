import { useEffect, useRef, useState, useCallback, type KeyboardEvent, type ClipboardEvent } from "react";
import { useNavigate, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Smartphone } from "lucide-react";

import { useAuthStore } from "@/stores/auth-store";
import { Button } from "@/shared/ui/Button";
import { GlassCard } from "@/shared/components/GlassCard";
import { SmilixLogo } from "@/shared/components/SmilixLogo";

const CODE_LENGTH = 6;

export default function TwoFactorPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const tempToken = (location.state as { tempToken?: string })?.tempToken;

  const { status, errorMessage, clearError, login2fa } = useAuthStore();

  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const isLoading = status === "loading";

  // Redirect if no tempToken in state
  useEffect(() => {
    if (!tempToken) {
      navigate("/login", { replace: true });
    }
  }, [tempToken, navigate]);

  // Set tempToken in auth store so login2fa can use it
  useEffect(() => {
    if (tempToken) {
      useAuthStore.setState({ tempToken });
    }
  }, [tempToken]);

  // Navigate on success
  useEffect(() => {
    if (status === "authenticated") {
      toast.success(t("auth.2fa.verified", "Two-factor authentication successful!"));
      navigate("/home", { replace: true });
    }
  }, [status, navigate, t]);

  // Show error toast
  useEffect(() => {
    if (status === "requires2fa" && errorMessage) {
      toast.error(errorMessage);
    }
  }, [status, errorMessage]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const focusInput = useCallback((index: number) => {
    inputRefs.current[index]?.focus();
  }, []);

  const handleChange = useCallback(
    (index: number, value: string) => {
      const digit = value.replace(/\D/g, "").slice(-1);
      setDigits((prev) => {
        const updated = [...prev];
        updated[index] = digit;
        return updated;
      });

      if (digit && index < CODE_LENGTH - 1) {
        focusInput(index + 1);
      }
    },
    [focusInput],
  );

  const handleKeyDown = useCallback(
    (index: number, e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !digits[index] && index > 0) {
        focusInput(index - 1);
      }
      if (e.key === "ArrowLeft" && index > 0) {
        e.preventDefault();
        focusInput(index - 1);
      }
      if (e.key === "ArrowRight" && index < CODE_LENGTH - 1) {
        e.preventDefault();
        focusInput(index + 1);
      }
    },
    [digits, focusInput],
  );

  const handlePaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, CODE_LENGTH);
      if (!pasted) return;

      const newDigits = Array(CODE_LENGTH).fill("");
      for (let i = 0; i < pasted.length; i++) {
        newDigits[i] = pasted[i];
      }
      setDigits(newDigits);

      const nextEmpty = pasted.length < CODE_LENGTH ? pasted.length : CODE_LENGTH - 1;
      focusInput(nextEmpty);
    },
    [focusInput],
  );

  const handleSubmit = async () => {
    const code = digits.join("");
    if (code.length !== CODE_LENGTH) {
      toast.error(t("auth.2fa.incomplete", "Please enter the full 6-digit code"));
      return;
    }
    await login2fa(code);
  };

  // Auto-submit when all digits are filled
  useEffect(() => {
    if (digits.every((d) => d !== "") && !isLoading) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [digits]);

  if (!tempToken) return null;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-background">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <SmilixLogo size="lg" />
        </div>

        <GlassCard padding="p-8">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Smartphone size={32} className="text-primary" />
            </div>
            <h1 className="text-2xl font-bold font-heading text-text-primary">
              {t("auth.2fa.title", "Two-Factor Authentication")}
            </h1>
            <p className="text-muted-foreground mt-2">
              {t(
                "auth.2fa.subtitle",
                "Enter the 6-digit code from your authenticator app",
              )}
            </p>
          </div>

          {/* Code Inputs */}
          <div className="flex justify-center gap-3 mb-8">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                onFocus={(e) => e.target.select()}
                disabled={isLoading}
                className={[
                  "w-12 h-14 sm:w-14 sm:h-16 text-center text-xl font-bold font-heading",
                  "rounded-xl border-2 bg-surface text-text-primary",
                  "transition-all duration-200",
                  "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
                  "disabled:opacity-50",
                  digit ? "border-primary" : "border-border-default",
                ].join(" ")}
                aria-label={`Digit ${index + 1}`}
              />
            ))}
          </div>

          {/* Verify Button */}
          <Button
            type="button"
            fullWidth
            loading={isLoading}
            disabled={isLoading || digits.some((d) => !d)}
            onClick={handleSubmit}
          >
            {t("auth.2fa.verify", "Verify")}
          </Button>

          {/* Back to login */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            <button
              type="button"
              onClick={() => navigate("/login", { replace: true })}
              className="text-primary hover:text-primary/80 font-semibold transition-colors cursor-pointer"
            >
              {t("auth.2fa.backToLogin", "Back to Sign In")}
            </button>
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
