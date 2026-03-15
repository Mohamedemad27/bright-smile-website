import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Smile } from "lucide-react";

import { Button } from "@/shared/ui";

export function HeroCard() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-6 text-white">
      {/* Decorative circles */}
      <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/10" />
      <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-white/10" />

      <div className="relative flex items-center gap-4">
        <div className="flex flex-col gap-3 flex-1">
          <h2 className="text-xl font-bold font-heading leading-tight">
            {t("home.hero.title", { defaultValue: "Get Your Smile Checked" })}
          </h2>
          <p className="text-sm text-white/80">
            {t("home.hero.subtitle", {
              defaultValue:
                "Regular dental checkups help prevent problems before they start.",
            })}
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="w-fit border-white text-white hover:bg-white/20"
            onClick={() => navigate("/services")}
          >
            {t("home.hero.cta", { defaultValue: "Book Now" })}
          </Button>
        </div>

        <div className="shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-white/20">
          <Smile size={32} className="text-white" />
        </div>
      </div>
    </div>
  );
}
