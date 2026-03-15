import { useTranslation } from "react-i18next";
import {
  ScanLine,
  MessageCircle,
  CalendarCheck,
  FileHeart,
  Star,
  Lightbulb,
} from "lucide-react";
import { Card } from "@/shared/ui";

const FEATURES = [
  { key: "aiScan", icon: ScanLine, color: "text-accent", bg: "bg-accent/10" },
  { key: "chatbot", icon: MessageCircle, color: "text-success", bg: "bg-success/10" },
  { key: "booking", icon: CalendarCheck, color: "text-primary", bg: "bg-primary/10" },
  { key: "history", icon: FileHeart, color: "text-rose", bg: "bg-rose/10" },
  { key: "reviews", icon: Star, color: "text-warning", bg: "bg-warning/10" },
  { key: "tips", icon: Lightbulb, color: "text-primary-600", bg: "bg-primary-50" },
] as const;

export function FeaturesSection() {
  const { t } = useTranslation();

  return (
    <section id="features" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            {t("landing.features.label")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-text-primary mb-4">
            {t("landing.features.title")}
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t("landing.features.subtitle")}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ key, icon: Icon, color, bg }) => (
            <Card
              key={key}
              padding="p-6"
              className="group hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                <Icon size={24} className={color} />
              </div>
              <h3 className="text-lg font-semibold font-heading text-text-primary mb-2">
                {t(`landing.features.${key}.title`)}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {t(`landing.features.${key}.description`)}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
