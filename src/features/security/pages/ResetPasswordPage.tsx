import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Mail, KeyRound, Lock } from "lucide-react";
import { toast } from "sonner";

import { Button, Input } from "@/shared/ui";
import {
  useRequestPasswordReset,
  useVerifyPasswordResetOtp,
  useConfirmPasswordReset,
} from "@/features/security/hooks";

/* ───── Step indicator ───── */

function StepIndicator({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <div className="flex items-center gap-2 justify-center">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={[
            "h-2 rounded-full transition-all duration-300",
            i === current ? "w-8 bg-primary" : i < current ? "w-8 bg-primary/40" : "w-2 bg-border-default",
          ]
            .join(" ")}
        />
      ))}
    </div>
  );
}

/* ───── Step schemas ───── */

const emailSchema = z.object({
  email: z.string().email("invalidEmail"),
});

const otpSchema = z.object({
  otp: z.string().length(6, "otpLength"),
});

const passwordSchema = z
  .object({
    new_password: z.string().min(8, "passwordTooShort"),
    new_password_confirm: z.string().min(1, "required"),
  })
  .refine((d) => d.new_password === d.new_password_confirm, {
    message: "passwordsDoNotMatch",
    path: ["new_password_confirm"],
  });

/* ───── Main Page ───── */

export default function ResetPasswordPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState("");

  const requestReset = useRequestPasswordReset();
  const verifyOtp = useVerifyPasswordResetOtp();
  const confirmReset = useConfirmPasswordReset();

  /* Step 1 — Email */
  const emailForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
  });

  const handleSendOtp = (data: z.infer<typeof emailSchema>) => {
    requestReset.mutate(data.email, {
      onSuccess: () => {
        setEmail(data.email);
        setStep(1);
        toast.success(
          t("security.otpSent", { defaultValue: "OTP sent to your email" }),
        );
      },
      onError: (err) => {
        toast.error(err instanceof Error ? err.message : t("common.error"));
      },
    });
  };

  /* Step 2 — OTP */
  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
  });

  const handleVerifyOtp = (data: z.infer<typeof otpSchema>) => {
    verifyOtp.mutate(
      { email, otp: data.otp },
      {
        onSuccess: (result) => {
          setResetToken(result.reset_token);
          setStep(2);
        },
        onError: (err) => {
          toast.error(err instanceof Error ? err.message : t("common.error"));
        },
      },
    );
  };

  /* Step 3 — New password */
  const passwordForm = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
  });

  const handleResetPassword = (data: z.infer<typeof passwordSchema>) => {
    confirmReset.mutate(
      {
        reset_token: resetToken,
        new_password: data.new_password,
        new_password_confirm: data.new_password_confirm,
      },
      {
        onSuccess: () => {
          toast.success(
            t("security.passwordResetSuccess", {
              defaultValue: "Password reset successfully",
            }),
          );
          navigate("/login");
        },
        onError: (err) => {
          toast.error(err instanceof Error ? err.message : t("common.error"));
        },
      },
    );
  };

  function getErrorMessage(key?: string) {
    if (!key) return undefined;
    return t(`common.${key}`, { defaultValue: key });
  }

  const stepIcons = [
    <Mail key="mail" size={20} />,
    <KeyRound key="key" size={20} />,
    <Lock key="lock" size={20} />,
  ];

  const stepTitles = [
    t("security.enterEmail", { defaultValue: "Enter your email" }),
    t("security.enterOtp", { defaultValue: "Enter verification code" }),
    t("security.newPasswordTitle", { defaultValue: "Set new password" }),
  ];

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => (step > 0 ? setStep(step - 1) : navigate(-1))}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-border-default hover:bg-muted transition-colors cursor-pointer"
          aria-label={t("common.back")}
        >
          <ArrowLeft size={20} className="text-text-primary" />
        </button>
        <h1 className="text-xl font-bold font-heading text-text-primary">
          {t("security.resetPassword", { defaultValue: "Reset Password" })}
        </h1>
      </div>

      {/* Step indicator */}
      <StepIndicator current={step} total={3} />

      {/* Step icon + title */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary-50 text-primary">
          {stepIcons[step]}
        </div>
        <p className="text-base font-semibold text-text-primary font-heading">
          {stepTitles[step]}
        </p>
      </div>

      {/* Step 1: Email */}
      {step === 0 && (
        <form
          onSubmit={emailForm.handleSubmit(handleSendOtp)}
          className="flex flex-col gap-4"
          noValidate
        >
          <Input
            label={t("auth.email")}
            type="email"
            autoComplete="email"
            leftIcon={<Mail size={18} />}
            error={getErrorMessage(emailForm.formState.errors.email?.message)}
            {...emailForm.register("email")}
          />
          <Button type="submit" fullWidth loading={requestReset.isPending}>
            {t("security.sendOtp", { defaultValue: "Send OTP" })}
          </Button>
        </form>
      )}

      {/* Step 2: OTP */}
      {step === 1 && (
        <form
          onSubmit={otpForm.handleSubmit(handleVerifyOtp)}
          className="flex flex-col gap-4"
          noValidate
        >
          <p className="text-sm text-text-secondary text-center">
            {t("security.otpSentTo", {
              defaultValue: "A 6-digit code was sent to {{email}}",
              email,
            })}
          </p>
          <Input
            label={t("security.otpCode", { defaultValue: "Verification Code" })}
            type="text"
            inputMode="numeric"
            maxLength={6}
            autoComplete="one-time-code"
            leftIcon={<KeyRound size={18} />}
            placeholder="000000"
            error={getErrorMessage(otpForm.formState.errors.otp?.message)}
            {...otpForm.register("otp")}
          />
          <Button type="submit" fullWidth loading={verifyOtp.isPending}>
            {t("security.verify", { defaultValue: "Verify" })}
          </Button>
        </form>
      )}

      {/* Step 3: New password */}
      {step === 2 && (
        <form
          onSubmit={passwordForm.handleSubmit(handleResetPassword)}
          className="flex flex-col gap-4"
          noValidate
        >
          <Input
            label={t("security.newPassword")}
            type="password"
            autoComplete="new-password"
            error={getErrorMessage(
              passwordForm.formState.errors.new_password?.message,
            )}
            {...passwordForm.register("new_password")}
          />
          <Input
            label={t("security.confirmNewPassword")}
            type="password"
            autoComplete="new-password"
            error={getErrorMessage(
              passwordForm.formState.errors.new_password_confirm?.message,
            )}
            {...passwordForm.register("new_password_confirm")}
          />
          <Button type="submit" fullWidth loading={confirmReset.isPending}>
            {t("security.resetPassword", { defaultValue: "Reset Password" })}
          </Button>
        </form>
      )}
    </div>
  );
}
