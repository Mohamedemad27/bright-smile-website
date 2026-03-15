import { useTranslation } from "react-i18next";
import { Star, Quote } from "lucide-react";
import { Card } from "@/shared/ui";

const TESTIMONIALS = [
  { key: "t1", name: "Nour A.", rating: 5 },
  { key: "t2", name: "Youssef M.", rating: 5 },
  { key: "t3", name: "Fatima K.", rating: 5 },
];

export function TestimonialsSection() {
  const { t } = useTranslation();

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            {t("landing.testimonials.label")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-text-primary mb-4">
            {t("landing.testimonials.title")}
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t("landing.testimonials.subtitle")}
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ key, name, rating }) => (
            <Card
              key={key}
              padding="p-6"
              className="relative"
            >
              <Quote size={32} className="text-primary/10 absolute top-4 right-4" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-warning text-warning" />
                ))}
              </div>

              <p className="text-text-secondary leading-relaxed mb-5 text-sm">
                "{t(`landing.testimonials.${key}.quote`)}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{name}</p>
                  <p className="text-xs text-text-secondary">
                    {t(`landing.testimonials.${key}.treatment`)}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
