import React, { Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { LoadingSpinner } from "@/shared/components/LoadingSpinner";
import { ProtectedRoute } from "@/config/routes/auth-guard";
import { GuestRoute } from "@/config/routes/guest-guard";
import { MainLayout } from "@/shared/layouts/MainLayout";
import { AuthLayout } from "@/shared/layouts/AuthLayout";

/* ─── Lazy page imports ─── */

// Landing page
const LandingPage = React.lazy(() => import("@/features/landing/pages/LandingPage"));

// Auth pages
const LoginPage = React.lazy(() => import("@/features/auth/pages/LoginPage"));
const RegisterPage = React.lazy(() => import("@/features/auth/pages/RegisterPage"));
const OtpVerificationPage = React.lazy(() => import("@/features/auth/pages/OtpVerificationPage"));
const TwoFactorPage = React.lazy(() => import("@/features/auth/pages/TwoFactorPage"));
const ResetPasswordPage = React.lazy(() => import("@/features/security/pages/ResetPasswordPage"));

// Main pages
const HomePage = React.lazy(() => import("@/features/home/pages/HomePage"));
const AiScanPage = React.lazy(() => import("@/features/ai-scan/pages/AiScanPage"));
const ServicesPage = React.lazy(() => import("@/features/services/pages/ServicesPage"));
const ProfilePage = React.lazy(() => import("@/features/profile/pages/ProfilePage"));

// Detail / secondary pages
const DoctorDetailPage = React.lazy(() => import("@/features/doctors/pages/DoctorDetailPage"));
const AppointmentsListPage = React.lazy(() => import("@/features/appointments/pages/AppointmentsListPage"));
const HistoryPage = React.lazy(() => import("@/features/appointments/pages/HistoryPage"));
const BookingPage = React.lazy(() => import("@/features/appointments/pages/BookingPage"));
const ChatbotPage = React.lazy(() => import("@/features/chatbot/pages/ChatbotPage"));
const NotificationsPage = React.lazy(() => import("@/features/notifications/pages/NotificationsPage"));
const PersonalInfoPage = React.lazy(() => import("@/features/profile/pages/PersonalInfoPage"));
const RecordsPage = React.lazy(() => import("@/features/medical-history/pages/RecordsPage"));
const FavoritesPage = React.lazy(() => import("@/features/favorites/pages/FavoritesPage"));
const SecurityPage = React.lazy(() => import("@/features/security/pages/SecurityPage"));
const ChangePasswordPage = React.lazy(() => import("@/features/security/pages/ChangePasswordPage"));
const TwoFactorSettingsPage = React.lazy(() => import("@/features/security/pages/TwoFactorSettingsPage"));
const TwoFactorSetupPage = React.lazy(() => import("@/features/security/pages/TwoFactorSetupPage"));

/* ─── Suspense wrapper ─── */

function PageSuspense({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[50vh]">
          <LoadingSpinner size={28} />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

/* ─── Router ─── */

export const router = createBrowserRouter([
  /* Public landing page */
  {
    path: "/",
    element: <PageSuspense><LandingPage /></PageSuspense>,
  },

  /* Guest routes (login, register, etc.) */
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/login",
            element: <PageSuspense><LoginPage /></PageSuspense>,
          },
          {
            path: "/register",
            element: <PageSuspense><RegisterPage /></PageSuspense>,
          },
          {
            path: "/otp-verification",
            element: <PageSuspense><OtpVerificationPage /></PageSuspense>,
          },
          {
            path: "/2fa",
            element: <PageSuspense><TwoFactorPage /></PageSuspense>,
          },
          {
            path: "/reset-password",
            element: <PageSuspense><ResetPasswordPage /></PageSuspense>,
          },
        ],
      },
    ],
  },

  /* Protected routes */
  {
    element: <ProtectedRoute />,
    children: [
      /* Main layout routes (with sidebar / bottom nav) */
      {
        element: <MainLayout />,
        children: [
          {
            path: "/home",
            element: <PageSuspense><HomePage /></PageSuspense>,
          },
          {
            path: "/ai-scan",
            element: <PageSuspense><AiScanPage /></PageSuspense>,
          },
          {
            path: "/services",
            element: <PageSuspense><ServicesPage /></PageSuspense>,
          },
          {
            path: "/profile",
            element: <PageSuspense><ProfilePage /></PageSuspense>,
          },
        ],
      },

      /* Non-layout routes (full-screen pages) */
      {
        path: "/doctor/:id",
        element: <PageSuspense><DoctorDetailPage /></PageSuspense>,
      },
      {
        path: "/appointments",
        element: <PageSuspense><AppointmentsListPage /></PageSuspense>,
      },
      {
        path: "/history",
        element: <PageSuspense><HistoryPage /></PageSuspense>,
      },
      {
        path: "/booking",
        element: <PageSuspense><BookingPage /></PageSuspense>,
      },
      {
        path: "/chatbot",
        element: <PageSuspense><ChatbotPage /></PageSuspense>,
      },
      {
        path: "/notifications",
        element: <PageSuspense><NotificationsPage /></PageSuspense>,
      },
      {
        path: "/personal-info",
        element: <PageSuspense><PersonalInfoPage /></PageSuspense>,
      },
      {
        path: "/records",
        element: <PageSuspense><RecordsPage /></PageSuspense>,
      },
      {
        path: "/favorites",
        element: <PageSuspense><FavoritesPage /></PageSuspense>,
      },
      {
        path: "/security",
        element: <PageSuspense><SecurityPage /></PageSuspense>,
      },
      {
        path: "/change-password",
        element: <PageSuspense><ChangePasswordPage /></PageSuspense>,
      },
      {
        path: "/two-factor-settings",
        element: <PageSuspense><TwoFactorSettingsPage /></PageSuspense>,
      },
      {
        path: "/two-factor-setup",
        element: <PageSuspense><TwoFactorSetupPage /></PageSuspense>,
      },
    ],
  },

  /* Catch-all */
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
