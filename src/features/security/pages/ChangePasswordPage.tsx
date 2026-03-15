import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button, Input } from "@/shared/ui";
import { useChangePassword } from "@/features/security/hooks";

const changePasswordSchema = z
  .object({
    old_password: z.string().min(1, "required"),
    new_password: z.string().min(8, "passwordTooShort"),
    new_password_confirm: z.string().min(1, "required"),
  })
  .refine((data) => data.new_password === data.new_password_confirm, {
    message: "passwordsDoNotMatch",
    path: ["new_password_confirm"],
  });

type ChangePasswordForm = z.infer<typeof changePasswordSchema>;

export default function ChangePasswordPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const changePassword = useChangePassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePasswordSchema),
  });

  function getErrorMessage(key?: string) {
    if (!key) return undefined;
    return t(`common.${key}`, { defaultValue: key });
  }

  const onSubmit = (data: ChangePasswordForm) => {
    changePassword.mutate(data, {
      onSuccess: () => {
        toast.success(t("security.passwordChanged"));
        navigate(-1);
      },
      onError: (err) => {
        toast.error(err instanceof Error ? err.message : t("common.error"));
      },
    });
  };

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
          {t("security.changePassword")}
        </h1>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <Input
          label={t("security.currentPassword")}
          type="password"
          autoComplete="current-password"
          error={getErrorMessage(errors.old_password?.message)}
          {...register("old_password")}
        />

        <Input
          label={t("security.newPassword")}
          type="password"
          autoComplete="new-password"
          error={getErrorMessage(errors.new_password?.message)}
          {...register("new_password")}
        />

        <Input
          label={t("security.confirmNewPassword")}
          type="password"
          autoComplete="new-password"
          error={getErrorMessage(errors.new_password_confirm?.message)}
          {...register("new_password_confirm")}
        />

        <Button
          type="submit"
          fullWidth
          loading={changePassword.isPending}
          className="mt-2"
        >
          {t("security.changePassword")}
        </Button>
      </form>
    </div>
  );
}
