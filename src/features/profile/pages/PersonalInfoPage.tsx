import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button, Input } from "@/shared/ui";
import { LoadingSpinner } from "@/shared/components";
import { useProfile, useUpdateProfile } from "@/features/profile/hooks";
import { useAuthStore } from "@/stores/auth-store";

const personalInfoSchema = z.object({
  first_name: z.string().min(1, "required"),
  last_name: z.string().min(1, "required"),
  email: z.string().email(),
  phone_number: z.string().optional(),
  date_of_birth: z.string().optional(),
});

type PersonalInfoForm = z.infer<typeof personalInfoSchema>;

export default function PersonalInfoPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();
  const authStoreUser = useAuthStore((s) => s.user);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<PersonalInfoForm>({
    resolver: zodResolver(personalInfoSchema),
  });

  // Pre-fill form when profile loads
  useEffect(() => {
    if (profile) {
      reset({
        first_name: profile.first_name ?? "",
        last_name: profile.last_name ?? "",
        email: profile.email ?? authStoreUser?.email ?? "",
        phone_number: profile.phone_number ?? "",
        date_of_birth: profile.date_of_birth ?? "",
      });
    }
  }, [profile, authStoreUser, reset]);

  function getErrorMessage(key?: string) {
    if (!key) return undefined;
    return t(`common.${key}`, { defaultValue: key });
  }

  const onSubmit = (data: PersonalInfoForm) => {
    // Remove email as it's read-only
    const { email: _, ...payload } = data;
    updateProfile.mutate(payload, {
      onSuccess: () => {
        toast.success(t("profile.profileUpdated"));
        // Update the auth store user with new data
        useAuthStore.setState((state) => ({
          user: state.user
            ? { ...state.user, ...payload }
            : state.user,
        }));
        navigate(-1);
      },
      onError: (err) => {
        toast.error(err instanceof Error ? err.message : t("common.error"));
      },
    });
  };

  if (isLoading) {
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
            {t("profile.personalInfo")}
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
          {t("profile.personalInfo")}
        </h1>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <Input
          label={t("auth.firstName")}
          error={getErrorMessage(errors.first_name?.message)}
          {...register("first_name")}
        />

        <Input
          label={t("auth.lastName")}
          error={getErrorMessage(errors.last_name?.message)}
          {...register("last_name")}
        />

        <Input
          label={t("auth.email")}
          type="email"
          readOnly
          className="opacity-60 cursor-not-allowed"
          {...register("email")}
        />

        <Input
          label={t("auth.phone")}
          type="tel"
          error={getErrorMessage(errors.phone_number?.message)}
          {...register("phone_number")}
        />

        <Input
          label={t("profile.dateOfBirth")}
          type="date"
          error={getErrorMessage(errors.date_of_birth?.message)}
          {...register("date_of_birth")}
        />

        <Button
          type="submit"
          fullWidth
          loading={updateProfile.isPending}
          disabled={!isDirty}
          className="mt-2"
        >
          {t("common.save")}
        </Button>
      </form>
    </div>
  );
}
