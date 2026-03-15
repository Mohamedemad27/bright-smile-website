import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Mail, Lock } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";

import { useAuthStore } from "@/stores/auth-store";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { Checkbox } from "@/shared/ui/Checkbox";
import { GlassCard } from "@/shared/components/GlassCard";
import { SmilixLogo } from "@/shared/components/SmilixLogo";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { status, errorMessage, fieldErrors, tempToken, clearError, login, loginWithGoogle } =
    useAuthStore();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const isLoading = status === "loading";

  // React to auth store status changes
  useEffect(() => {
    if (status === "authenticated") {
      navigate("/home", { replace: true });
    }
  }, [status, navigate]);

  useEffect(() => {
    if (status === "requires2fa" && tempToken) {
      navigate("/2fa", { state: { tempToken }, replace: true });
    }
  }, [status, tempToken, navigate]);

  useEffect(() => {
    if (status === "error" && errorMessage) {
      toast.error(errorMessage);
    }
  }, [status, errorMessage]);

  // Map backend field errors to form errors
  useEffect(() => {
    if (fieldErrors && Object.keys(fieldErrors).length > 0) {
      for (const [field, messages] of Object.entries(fieldErrors)) {
        if (field === "email" || field === "password") {
          setError(field, { message: messages[0] });
        }
      }
    }
  }, [fieldErrors, setError]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const onSubmit = async (data: LoginFormData) => {
    await login(data.email, data.password);
  };

  const handleGoogleSuccess = async (credentialResponse: { credential?: string }) => {
    if (credentialResponse.credential) {
      await loginWithGoogle(credentialResponse.credential);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-background">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <SmilixLogo size="lg" />
        </div>

        <GlassCard padding="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold font-heading text-text-primary">
              {t("auth.login.title", "Welcome Back")}
            </h1>
            <p className="text-muted-foreground mt-2">
              {t("auth.login.subtitle", "Sign in to your account")}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <Input
              label={t("auth.fields.email", "Email")}
              type="email"
              placeholder={t("auth.placeholders.email", "you@example.com")}
              leftIcon={<Mail size={18} />}
              error={errors.email?.message}
              autoComplete="email"
              {...register("email")}
            />

            <Input
              label={t("auth.fields.password", "Password")}
              type="password"
              placeholder={t("auth.placeholders.password", "Enter your password")}
              leftIcon={<Lock size={18} />}
              error={errors.password?.message}
              autoComplete="current-password"
              {...register("password")}
            />

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
              <Checkbox
                label={t("auth.login.rememberMe", "Remember me")}
                {...register("rememberMe")}
              />
              <Link
                to="/reset-password"
                className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
              >
                {t("auth.login.forgotPassword", "Forgot password?")}
              </Link>
            </div>

            {/* Submit */}
            <Button type="submit" fullWidth loading={isLoading} disabled={isLoading}>
              {t("auth.login.submit", "Sign In")}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-border-default" />
            <span className="text-sm text-muted-foreground">
              {t("auth.login.orContinueWith", "or continue with")}
            </span>
            <div className="flex-1 h-px bg-border-default" />
          </div>

          {/* Google Sign-In */}
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => toast.error(t("auth.login.googleError", "Google sign-in failed"))}
              size="large"
              width="100%"
              text="continue_with"
              shape="pill"
            />
          </div>

          {/* Register link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            {t("auth.login.noAccount", "Don't have an account?")}{" "}
            <Link
              to="/register"
              className="text-primary hover:text-primary/80 font-semibold transition-colors"
            >
              {t("auth.login.register", "Register")}
            </Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
