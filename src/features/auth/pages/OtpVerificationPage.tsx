import { useEffect, useRef, useState, useCallback, type KeyboardEvent, type ClipboardEvent } from "react";
import { useNavigate, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ShieldCheck } from "lucide-react";

import { useAuthStore } from "@/stores/auth-store";
import { Button } from "@/shared/ui/Button";
import { GlassCard } from "@/shared/components/GlassCard";
import { SmilixLogo } from "@/shared/components/SmilixLogo";

const OTP_LENGTH = 6;
const RESEND_COUNTDOWN = 60;

export default function OtpVerificationPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const email = (location.state as { email?: string })?.email;

  const { status, errorMessage, clearError, verifyOtp, requestOtp } = useAuthStore();

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN);
  const [isResending, setIsResending] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const isLoading = status === "loading";
  const canResend = countdown === 0 && !isResending;

  // Redirect if no email in state
  useEffect(() => {
    if (!email) {
      navigate("/register", { replace: true });
    }
  }, [email, navigate]);

  // Navigate on success
  useEffect(() => {
    if (status === "authenticated") {
      toast.success(t("auth.otp.verified", "Email verified successfully!"));
      navigate("/home", { replace: true });
    }
  }, [status, navigate, t]);

  // Show error toast
  useEffect(() => {
    if (status === "error" && errorMessage) {
      toast.error(errorMessage);
    }
  }, [status, errorMessage]);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const focusInput = useCallback((index: number) => {
    inputRefs.current[index]?.focus();
  }, []);

  const handleChange = useCallback(
    (index: number, value: string) => {
      // Only accept single digits
      const digit = value.replace(/\D/g, "").slice(-1);
      setDigits((prev) => {
        const updated = [...prev];
        updated[index] = digit;
        return updated;
      });

      // Auto-focus next input
      if (digit && index < OTP_LENGTH - 1) {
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
      if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
        e.preventDefault();
        focusInput(index + 1);
      }
    },
    [digits, focusInput],
  );

  const handlePaste = useCallback(
    (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
      if (!pasted) return;

      const newDigits = Array(OTP_LENGTH).fill("");
      for (let i = 0; i < pasted.length; i++) {
        newDigits[i] = pasted[i];
      }
      setDigits(newDigits);

      // Focus the next empty input or the last one
      const nextEmpty = pasted.length < OTP_LENGTH ? pasted.length : OTP_LENGTH - 1;
      focusInput(nextEmpty);
    },
    [focusInput],
  );

  const handleSubmit = async () => {
    if (!email) return;
    const otp = digits.join("");
    if (otp.length !== OTP_LENGTH) {
      toast.error(t("auth.otp.incomplete", "Please enter the full verification code"));
      return;
    }
    await verifyOtp(email, otp);
  };

  const handleResend = async () => {
    if (!email || !canResend) return;
    setIsResending(true);
    await requestOtp(email);
    setIsResending(false);
    setCountdown(RESEND_COUNTDOWN);
    setDigits(Array(OTP_LENGTH).fill(""));
    focusInput(0);
    toast.success(t("auth.otp.resent", "Verification code sent!"));
  };

  // Auto-submit when all digits are filled
  useEffect(() => {
    if (digits.every((d) => d !== "") && !isLoading) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [digits]);

  if (!email) return null;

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
              <ShieldCheck size={32} className="text-primary" />
            </div>
            <h1 className="text-2xl font-bold font-heading text-text-primary">
              {t("auth.otp.title", "Verify Your Email")}
            </h1>
            <p className="text-muted-foreground mt-2">
              {t("auth.otp.subtitle", "We sent a verification code to")}{" "}
              <span className="font-medium text-text-primary">{email}</span>
            </p>
          </div>

          {/* OTP Inputs */}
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
            {t("auth.otp.verify", "Verify")}
          </Button>

          {/* Resend */}
          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              {t("auth.otp.noCode", "Didn't receive the code?")}{" "}
              {canResend ? (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-primary hover:text-primary/80 font-semibold transition-colors cursor-pointer"
                >
                  {t("auth.otp.resend", "Resend")}
                </button>
              ) : (
                <span className="text-muted-foreground font-medium">
                  {t("auth.otp.resendIn", "Resend in {{seconds}}s", { seconds: countdown })}
                </span>
              )}
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
