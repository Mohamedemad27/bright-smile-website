import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/ui";

export function CtaSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-text-primary mb-6 leading-tight">
          {t("landing.cta.title")}
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8">
          {t("landing.cta.subtitle")}
        </p>
        <Button
          size="lg"
          rightIcon={<ArrowRight size={20} />}
          onClick={() => navigate("/register")}
        >
          {t("landing.cta.button")}
        </Button>
      </div>
    </section>
  );
}
