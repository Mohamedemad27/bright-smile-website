import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Mail, Lock, User, Phone, Calendar } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";

import { useAuthStore } from "@/stores/auth-store";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { Checkbox } from "@/shared/ui/Checkbox";
import { GlassCard } from "@/shared/components/GlassCard";
import { SmilixLogo } from "@/shared/components/SmilixLogo";

const registerSchema = z
  .object({
    first_name: z.string().min(1, "First name is required").max(50),
    last_name: z.string().min(1, "Last name is required").max(50),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain an uppercase letter")
      .regex(/[a-z]/, "Password must contain a lowercase letter")
      .regex(/[0-9]/, "Password must contain a number"),
    password_confirm: z.string().min(1, "Please confirm your password"),
    phone_number: z.string().optional(),
    date_of_birth: z.string().optional(),
    diabetes: z.boolean().optional(),
    heart_disease: z.boolean().optional(),
    blood_pressure: z.boolean().optional(),
    allergies: z.boolean().optional(),
    bleeding_disorders: z.boolean().optional(),
    asthma: z.boolean().optional(),
    pregnancy: z.boolean().optional(),
    smoking: z.boolean().optional(),
    previous_dental_surgery: z.boolean().optional(),
    medical_notes: z.string().optional(),
  })
  .refine((data) => data.password === data.password_confirm, {
    message: "Passwords do not match",
    path: ["password_confirm"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const medicalHistoryFields = [
  "diabetes",
  "heart_disease",
  "blood_pressure",
  "allergies",
  "bleeding_disorders",
  "asthma",
  "pregnancy",
  "smoking",
  "previous_dental_surgery",
] as const;

export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    status,
    errorMessage,
    fieldErrors,
    registeredEmail,
    clearError,
    register: authRegister,
    loginWithGoogle,
  } = useAuthStore();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      password_confirm: "",
      phone_number: "",
      date_of_birth: "",
      diabetes: false,
      heart_disease: false,
      blood_pressure: false,
      allergies: false,
      bleeding_disorders: false,
      asthma: false,
      pregnancy: false,
      smoking: false,
      previous_dental_surgery: false,
      medical_notes: "",
    },
  });

  const isLoading = status === "loading";

  // Navigate on successful registration
  useEffect(() => {
    if (status === "registered" && registeredEmail) {
      toast.success(t("auth.register.success", "Account created! Please verify your email."));
      navigate("/otp-verification", { state: { email: registeredEmail }, replace: true });
    }
  }, [status, registeredEmail, navigate, t]);

  // Navigate on Google login success
  useEffect(() => {
    if (status === "authenticated") {
      navigate("/home", { replace: true });
    }
  }, [status, navigate]);

  // Show error toast
  useEffect(() => {
    if (status === "error" && errorMessage) {
      toast.error(errorMessage);
    }
  }, [status, errorMessage]);

  // Map backend field errors to form
  useEffect(() => {
    if (fieldErrors && Object.keys(fieldErrors).length > 0) {
      for (const [field, messages] of Object.entries(fieldErrors)) {
        if (field in registerSchema.shape || field === "password_confirm") {
          setError(field as keyof RegisterFormData, { message: messages[0] });
        }
      }
    }
  }, [fieldErrors, setError]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const onSubmit = async (data: RegisterFormData) => {
    const payload = {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      password: data.password,
      password_confirm: data.password_confirm,
      phone_number: data.phone_number || "",
      date_of_birth: data.date_of_birth || "",
      medical_history: {
        diabetes: data.diabetes ?? false,
        heart_disease: data.heart_disease ?? false,
        blood_pressure: data.blood_pressure ?? false,
        allergies: data.allergies ?? false,
        bleeding_disorders: data.bleeding_disorders ?? false,
        asthma: data.asthma ?? false,
        pregnancy: data.pregnancy ?? false,
        smoking: data.smoking ?? false,
        previous_dental_surgery: data.previous_dental_surgery ?? false,
      },
      medical_notes: data.medical_notes || "",
    };

    await authRegister(payload);
  };

  const handleGoogleSuccess = async (credentialResponse: { credential?: string }) => {
    if (credentialResponse.credential) {
      await loginWithGoogle(credentialResponse.credential);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-background">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <SmilixLogo size="lg" />
        </div>

        <GlassCard padding="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold font-heading text-text-primary">
              {t("auth.register.title", "Create Account")}
            </h1>
            <p className="text-muted-foreground mt-2">
              {t("auth.register.subtitle", "Join Smilix for better dental care")}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
            {/* ── Personal Information ── */}
            <fieldset>
              <legend className="text-base font-semibold font-heading text-text-primary mb-4">
                {t("auth.register.sections.personal", "Personal Information")}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label={t("auth.fields.firstName", "First Name")}
                  placeholder={t("auth.placeholders.firstName", "John")}
                  leftIcon={<User size={18} />}
                  error={errors.first_name?.message}
                  autoComplete="given-name"
                  {...register("first_name")}
                />
                <Input
                  label={t("auth.fields.lastName", "Last Name")}
                  placeholder={t("auth.placeholders.lastName", "Doe")}
                  leftIcon={<User size={18} />}
                  error={errors.last_name?.message}
                  autoComplete="family-name"
                  {...register("last_name")}
                />
              </div>
            </fieldset>

            {/* ── Account Information ── */}
            <fieldset>
              <legend className="text-base font-semibold font-heading text-text-primary mb-4">
                {t("auth.register.sections.account", "Account Information")}
              </legend>
              <div className="flex flex-col gap-4">
                <Input
                  label={t("auth.fields.email", "Email")}
                  type="email"
                  placeholder={t("auth.placeholders.email", "you@example.com")}
                  leftIcon={<Mail size={18} />}
                  error={errors.email?.message}
                  autoComplete="email"
                  {...register("email")}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label={t("auth.fields.password", "Password")}
                    type="password"
                    placeholder={t("auth.placeholders.password", "Min. 8 characters")}
                    leftIcon={<Lock size={18} />}
                    error={errors.password?.message}
                    autoComplete="new-password"
                    {...register("password")}
                  />
                  <Input
                    label={t("auth.fields.confirmPassword", "Confirm Password")}
                    type="password"
                    placeholder={t("auth.placeholders.confirmPassword", "Re-enter password")}
                    leftIcon={<Lock size={18} />}
                    error={errors.password_confirm?.message}
                    autoComplete="new-password"
                    {...register("password_confirm")}
                  />
                </div>
              </div>
            </fieldset>

            {/* ── Contact Information ── */}
            <fieldset>
              <legend className="text-base font-semibold font-heading text-text-primary mb-4">
                {t("auth.register.sections.contact", "Contact Information")}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label={t("auth.fields.phone", "Phone Number")}
                  type="tel"
                  placeholder={t("auth.placeholders.phone", "+20 1XX XXX XXXX")}
                  leftIcon={<Phone size={18} />}
                  error={errors.phone_number?.message}
                  autoComplete="tel"
                  {...register("phone_number")}
                />
                <Input
                  label={t("auth.fields.dateOfBirth", "Date of Birth")}
                  type="date"
                  leftIcon={<Calendar size={18} />}
                  error={errors.date_of_birth?.message}
                  autoComplete="bday"
                  {...register("date_of_birth")}
                />
              </div>
            </fieldset>

            {/* ── Medical History ── */}
            <fieldset>
              <legend className="text-base font-semibold font-heading text-text-primary mb-4">
                {t("auth.register.sections.medical", "Medical History")}
              </legend>
              <p className="text-sm text-muted-foreground mb-4">
                {t(
                  "auth.register.medicalHint",
                  "Select any conditions that apply to you. This helps us provide better care.",
                )}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {medicalHistoryFields.map((field) => (
                  <Checkbox
                    key={field}
                    label={t(
                      `auth.register.medical.${field}`,
                      field
                        .replace(/_/g, " ")
                        .replace(/\b\w/g, (c) => c.toUpperCase()),
                    )}
                    {...register(field)}
                  />
                ))}
              </div>

              {/* Medical Notes */}
              <div className="mt-4 flex flex-col gap-1.5">
                <label
                  htmlFor="medical-notes"
                  className="text-sm font-medium text-text-primary font-heading"
                >
                  {t("auth.fields.medicalNotes", "Additional Medical Notes")}
                </label>
                <textarea
                  id="medical-notes"
                  rows={3}
                  placeholder={t(
                    "auth.placeholders.medicalNotes",
                    "Any other medical conditions or notes...",
                  )}
                  className={[
                    "w-full rounded-2xl border bg-surface text-text-primary",
                    "placeholder:text-muted-foreground",
                    "transition-colors duration-200 p-4 resize-none",
                    "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
                    "border-border-default",
                  ].join(" ")}
                  {...register("medical_notes")}
                />
              </div>
            </fieldset>

            {/* Submit */}
            <Button type="submit" fullWidth loading={isLoading} disabled={isLoading}>
              {t("auth.register.submit", "Create Account")}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-border-default" />
            <span className="text-sm text-muted-foreground">
              {t("auth.register.orContinueWith", "or continue with")}
            </span>
            <div className="flex-1 h-px bg-border-default" />
          </div>

          {/* Google Sign-In */}
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() =>
                toast.error(t("auth.register.googleError", "Google sign-in failed"))
              }
              size="large"
              width="100%"
              text="continue_with"
              shape="pill"
            />
          </div>

          {/* Login link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            {t("auth.register.hasAccount", "Already have an account?")}{" "}
            <Link
              to="/login"
              className="text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              {t("auth.register.login", "Sign In")}
            </Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
