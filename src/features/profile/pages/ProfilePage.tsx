import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import {
  User,
  CreditCard,
  ShieldCheck,
  Bell,
  Info,
  FileText,
  Lock,
  Globe,
  Moon,
  Mail,
  Smartphone,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/ui";
import { ProfileCard } from "@/features/profile/components/ProfileCard";
import { QuickActionButtons } from "@/features/profile/components/QuickActionButtons";
import {
  MenuGroup,
  type MenuItemData,
} from "@/features/profile/components/MenuGroup";
import { useAuthStore } from "@/stores/auth-store";
import { useSettingsStore } from "@/stores/settings-store";

/* ───── Toggle Switch ───── */

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
      className={[
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer shrink-0",
        checked ? "bg-primary" : "bg-border-default",
      ].join(" ")}
    >
      <span
        className={[
          "inline-block h-4 w-4 rounded-full bg-white transition-transform",
          checked ? "translate-x-6" : "translate-x-1",
        ].join(" ")}
      />
    </button>
  );
}

/* ───── Language Selector ───── */

function LanguageSelector({
  locale,
  onChange,
}: {
  locale: "en" | "ar";
  onChange: (l: "en" | "ar") => void;
}) {
  return (
    <select
      value={locale}
      onChange={(e) => onChange(e.target.value as "en" | "ar")}
      onClick={(e) => e.stopPropagation()}
      className="text-xs font-medium text-primary bg-primary-50 border border-primary/15 rounded-lg px-2 py-1 cursor-pointer focus:outline-none"
    >
      <option value="en">English</option>
      <option value="ar">العربية</option>
    </select>
  );
}

/* ───── Main Page ───── */

export default function ProfilePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const { darkMode, toggleDarkMode, locale, setLocale } = useSettingsStore();

  // Notification prefs — local state (could be fetched from profile API)
  // For now we use local toggles; real app would fetch/update via API
  const handleLogout = async () => {
    await logout();
    toast.success(t("profile.loggedOut", { defaultValue: "Logged out" }));
    navigate("/login");
  };

  /* ─── Preferences ─── */

  const preferencesItems: MenuItemData[] = [
    {
      icon: <Moon size={18} />,
      label: t("profile.darkMode"),
      right: <Toggle checked={darkMode} onChange={toggleDarkMode} />,
      onClick: toggleDarkMode,
    },
    {
      icon: <Globe size={18} />,
      label: t("profile.language"),
      right: <LanguageSelector locale={locale} onChange={setLocale} />,
    },
    {
      icon: <Smartphone size={18} />,
      label: t("profile.pushNotifications"),
      right: <Toggle checked={false} onChange={() => {}} />,
    },
    {
      icon: <Mail size={18} />,
      label: t("profile.emailNotifications"),
      right: <Toggle checked={false} onChange={() => {}} />,
    },
  ];

  /* ─── Account ─── */

  const accountItems: MenuItemData[] = [
    {
      icon: <User size={18} />,
      label: t("profile.personalInfo"),
      to: "/personal-info",
    },
    {
      icon: <CreditCard size={18} />,
      label: t("profile.paymentMethods", { defaultValue: "Payment Methods" }),
      disabled: true,
    },
    {
      icon: <ShieldCheck size={18} />,
      label: t("nav.security"),
      to: "/security",
    },
    {
      icon: <Bell size={18} />,
      label: t("profile.notificationSettings", {
        defaultValue: "Notification Settings",
      }),
      to: "/notifications",
    },
  ];

  /* ─── App ─── */

  const appItems: MenuItemData[] = [
    {
      icon: <Info size={18} />,
      label: t("profile.about", { defaultValue: "About" }),
    },
    {
      icon: <FileText size={18} />,
      label: t("profile.terms", { defaultValue: "Terms of Service" }),
    },
    {
      icon: <Lock size={18} />,
      label: t("profile.privacy", { defaultValue: "Privacy Policy" }),
    },
  ];

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Title */}
      <h1 className="text-xl font-bold font-heading text-text-primary">
        {t("profile.title")}
      </h1>

      <ProfileCard />

      <QuickActionButtons />

      <MenuGroup
        title={t("profile.preferences", { defaultValue: "Preferences" })}
        items={preferencesItems}
      />

      <MenuGroup
        title={t("profile.account", { defaultValue: "Account" })}
        items={accountItems}
      />

      <MenuGroup
        title={t("profile.app", { defaultValue: "App" })}
        items={appItems}
      />

      {/* Logout */}
      <Button
        variant="danger"
        fullWidth
        leftIcon={<LogOut size={18} />}
        onClick={handleLogout}
      >
        {t("nav.logout")}
      </Button>
    </div>
  );
}
