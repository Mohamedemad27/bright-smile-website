import { useTranslation } from "react-i18next";
import { UserPlus, Search, CalendarCheck, Smile } from "lucide-react";

const STEPS = [
  { key: "register", icon: UserPlus, color: "bg-primary" },
  { key: "findDoctor", icon: Search, color: "bg-accent" },
  { key: "book", icon: CalendarCheck, color: "bg-success" },
  { key: "smile", icon: Smile, color: "bg-warning" },
] as const;

export function HowItWorksSection() {
  const { t } = useTranslation();

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            {t("landing.howItWorks.label")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-text-primary mb-4">
            {t("landing.howItWorks.title")}
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t("landing.howItWorks.subtitle")}
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {STEPS.map(({ key, icon: Icon, color }, index) => (
            <div key={key} className="relative flex flex-col items-center text-center group">
              {/* Connector line (desktop) */}
              {index < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+32px)] w-[calc(100%-64px)] h-[2px] bg-border-default" />
              )}

              {/* Step number + icon */}
              <div className="relative mb-5">
                <div className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center shadow-button`}>
                  <Icon size={28} className="text-white" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-surface border-2 border-primary text-primary text-xs font-bold flex items-center justify-center shadow-xs">
                  {index + 1}
                </span>
              </div>

              <h3 className="text-base font-semibold font-heading text-text-primary mb-2">
                {t(`landing.howItWorks.${key}.title`)}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
                {t(`landing.howItWorks.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
