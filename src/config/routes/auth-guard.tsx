import { useEffect } from "react";
import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "@/stores/auth-store";
import { LoadingSpinner } from "@/shared/components/LoadingSpinner";

export function ProtectedRoute() {
  const status = useAuthStore((s) => s.status);
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    if (status === "initial") {
      void checkAuth();
    }
  }, [status, checkAuth]);

  if (status === "initial" || status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <LoadingSpinner size={32} />
      </div>
    );
  }

  if (status !== "authenticated") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
