import { useTranslation } from "react-i18next";
import { format } from "date-fns";

import { useAuthStore } from "@/stores/auth-store";

export function HomeHeader() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const firstName = user?.first_name ?? t("home.guest");

  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-2xl font-bold font-heading text-text-primary">
        {t("home.greeting", { name: firstName })}
      </h1>
      <p className="text-sm text-text-secondary">
        {format(new Date(), "EEEE, MMMM d, yyyy")}
      </p>
    </header>
  );
}
