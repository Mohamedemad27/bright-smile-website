import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Star, ArrowRight } from "lucide-react";
import { Button, Card } from "@/shared/ui";

const SHOWCASE_DOCTORS = [
  { name: "Dr. Sarah Ahmed", specialty: "Orthodontist", rating: 4.9, reviews: 127, initial: "S" },
  { name: "Dr. Omar Hassan", specialty: "Cosmetic Dentist", rating: 4.8, reviews: 98, initial: "O" },
  { name: "Dr. Layla Mansour", specialty: "Periodontist", rating: 4.9, reviews: 156, initial: "L" },
  { name: "Dr. Karim Nabil", specialty: "Oral Surgeon", rating: 4.7, reviews: 84, initial: "K" },
];

export function DoctorsShowcase() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section id="doctors" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            {t("landing.doctors.label")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-text-primary mb-4">
            {t("landing.doctors.title")}
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t("landing.doctors.subtitle")}
          </p>
        </div>

        {/* Doctor cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {SHOWCASE_DOCTORS.map((doctor) => (
            <Card
              key={doctor.name}
              padding="p-6"
              className="flex flex-col items-center text-center hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-white font-heading">
                  {doctor.initial}
                </span>
              </div>
              <h3 className="text-base font-semibold font-heading text-text-primary mb-1">
                {doctor.name}
              </h3>
              <p className="text-sm text-text-secondary mb-3">{doctor.specialty}</p>
              <div className="flex items-center gap-1.5 mb-1">
                <Star size={14} className="fill-warning text-warning" />
                <span className="text-sm font-semibold text-text-primary">{doctor.rating}</span>
                <span className="text-xs text-text-secondary">
                  ({doctor.reviews} {t("landing.doctors.reviews")})
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            variant="secondary"
            rightIcon={<ArrowRight size={18} />}
            onClick={() => navigate("/register")}
          >
            {t("landing.doctors.cta")}
          </Button>
        </div>
      </div>
    </section>
  );
}
