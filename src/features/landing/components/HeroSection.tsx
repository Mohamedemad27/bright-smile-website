import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { ArrowRight, Shield, Sparkles, Users } from "lucide-react";
import { Button } from "@/shared/ui";

export function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero-overlay" />

      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/5" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-accent/5" />
        <div className="absolute top-1/4 left-1/4 w-48 h-48 rounded-full bg-primary/3" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary px-4 py-2 rounded-full text-sm font-medium w-fit">
              <Sparkles size={16} />
              {t("landing.hero.badge")}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading leading-tight text-text-primary">
              {t("landing.hero.title")}
              <span className="bg-gradient-primary bg-clip-text text-transparent block mt-2">
                {t("landing.hero.titleHighlight")}
              </span>
            </h1>

            <p className="text-lg text-text-secondary max-w-lg leading-relaxed">
              {t("landing.hero.subtitle")}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                rightIcon={<ArrowRight size={20} />}
                onClick={() => navigate("/register")}
              >
                {t("landing.hero.cta")}
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t("landing.hero.ctaSecondary")}
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-4">
              {[
                { icon: Users, label: t("landing.hero.trust1") },
                { icon: Shield, label: t("landing.hero.trust2") },
                { icon: Sparkles, label: t("landing.hero.trust3") },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-text-secondary">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center">
                    <Icon size={16} className="text-primary" />
                  </div>
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Illustration / visual */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative w-full max-w-lg aspect-square">
              {/* Main card */}
              <div className="absolute inset-8 rounded-3xl bg-gradient-primary shadow-glass flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="text-7xl mb-4">🦷</div>
                  <h3 className="text-2xl font-heading font-bold mb-2">{t("landing.hero.cardTitle")}</h3>
                  <p className="text-white/70 text-sm">{t("landing.hero.cardSubtitle")}</p>
                </div>
              </div>

              {/* Floating mini cards */}
              <div className="absolute top-4 right-4 bg-surface rounded-2xl shadow-card p-4 flex items-center gap-3 animate-bounce" style={{ animationDuration: "3s" }}>
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <Shield size={20} className="text-success" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-text-primary">{t("landing.hero.floatCard1Title")}</p>
                  <p className="text-[11px] text-text-secondary">{t("landing.hero.floatCard1Sub")}</p>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 bg-surface rounded-2xl shadow-card p-4 flex items-center gap-3 animate-bounce" style={{ animationDuration: "3.5s", animationDelay: "0.5s" }}>
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Sparkles size={20} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-text-primary">{t("landing.hero.floatCard2Title")}</p>
                  <p className="text-[11px] text-text-secondary">{t("landing.hero.floatCard2Sub")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
