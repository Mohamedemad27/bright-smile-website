import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Heart,
  MapPin,
  Clock,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  Star,
  ExternalLink,
} from "lucide-react";
import { format, parseISO } from "date-fns";

import { GlassCard, SectionTitle, LoadingSpinner } from "@/shared/components";
import { Button, Badge, StarRating, Card } from "@/shared/ui";
import { useDoctorDetail } from "@/features/doctors/hooks";
import { useFavoritesStore } from "@/stores/favorites-store";
import type { DoctorDetail, DoctorReview } from "@/features/doctors/types";

/* ───── Sub-components ───── */

function HeroSection({
  doctor,
  isFav,
  onToggleFav,
  onBack,
}: {
  doctor: DoctorDetail;
  isFav: boolean;
  onToggleFav: () => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();

  return (
    <div className="relative rounded-2xl overflow-hidden bg-gradient-primary p-6 text-white">
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />

      <div className="relative flex flex-col gap-4">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 transition-colors cursor-pointer"
            aria-label={t("common.back", { defaultValue: "Go back" })}
          >
            <ArrowLeft size={20} />
          </button>

          <button
            onClick={onToggleFav}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 transition-colors cursor-pointer"
            aria-label={
              isFav
                ? t("common.unfavorite", {
                    defaultValue: "Remove from favorites",
                  })
                : t("common.favorite", { defaultValue: "Add to favorites" })
            }
          >
            <Heart
              size={20}
              className={isFav ? "fill-white text-white" : "fill-none text-white"}
            />
          </button>
        </div>

        {/* Doctor info */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full border-2 border-white/40 bg-white/20 flex items-center justify-center overflow-hidden shrink-0">
            {doctor.profile_image_url ? (
              <img
                src={doctor.profile_image_url}
                alt={doctor.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-2xl font-bold">
                {doctor.name.charAt(0)}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold font-heading">{doctor.name}</h1>
            <div className="flex items-center gap-2">
              <StarRating value={Math.round(doctor.rating)} size={16} />
              <span className="text-sm text-white/80">
                {Number(doctor.rating).toFixed(1)} ({doctor.total_reviews})
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-primary shrink-0">{icon}</div>
      <div className="flex flex-col min-w-0">
        <span className="text-xs text-text-secondary">{label}</span>
        <span className="text-sm text-text-primary">{value}</span>
      </div>
    </div>
  );
}

function InfoSection({ doctor }: { doctor: DoctorDetail }) {
  const { t } = useTranslation();

  return (
    <GlassCard className="flex flex-col gap-4">
      {doctor.location && (
        <InfoRow
          icon={<MapPin size={18} />}
          label={t("doctor.location", { defaultValue: "Location" })}
          value={doctor.location}
        />
      )}
      {doctor.working_hours && (
        <InfoRow
          icon={<Clock size={18} />}
          label={t("doctor.workingHours", { defaultValue: "Working Hours" })}
          value={doctor.working_hours}
        />
      )}
      {doctor.phone_number && (
        <InfoRow
          icon={<Phone size={18} />}
          label={t("doctor.phone", { defaultValue: "Phone" })}
          value={doctor.phone_number}
        />
      )}
      {doctor.email && (
        <InfoRow
          icon={<Mail size={18} />}
          label={t("doctor.email", { defaultValue: "Email" })}
          value={doctor.email}
        />
      )}
    </GlassCard>
  );
}

function BioSection({ bio }: { bio: string }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const isLong = bio.length > 200;

  return (
    <div className="flex flex-col gap-2">
      <SectionTitle>
        {t("doctor.bio", { defaultValue: "About" })}
      </SectionTitle>
      <p
        className={[
          "text-sm text-text-secondary leading-relaxed",
          !expanded && isLong ? "line-clamp-4" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {bio}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer w-fit"
        >
          {expanded
            ? t("common.showLess", { defaultValue: "Show Less" })
            : t("common.showMore", { defaultValue: "Show More" })}
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      )}
    </div>
  );
}

function CategoriesSection({
  categories,
}: {
  categories: DoctorDetail["categories"];
}) {
  const { t } = useTranslation();

  if (categories.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <SectionTitle>
        {t("doctor.categories", { defaultValue: "Specialties" })}
      </SectionTitle>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <span
            key={cat.id}
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-primary-50 text-primary border border-primary/15"
          >
            {cat.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function ServicesSection({
  services,
}: {
  services: DoctorDetail["services"];
}) {
  const { t } = useTranslation();

  if (services.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <SectionTitle>
        {t("doctor.services", { defaultValue: "Services" })}
      </SectionTitle>
      <div className="flex flex-col gap-2">
        {services.map((svc) => (
          <div
            key={svc.id}
            className="flex items-center justify-between py-3 px-4 rounded-xl bg-surface border border-border-default"
          >
            <span className="text-sm text-text-primary">{svc.name}</span>
            <span className="text-sm font-semibold text-primary">
              ${Number(svc.price).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: DoctorReview }) {
  return (
    <Card padding="p-4" className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-text-primary font-heading">
          {review.patient_name}
        </p>
        <StarRating value={review.rating} size={14} />
      </div>
      <p className="text-sm text-text-secondary leading-relaxed">
        {review.comment}
      </p>
      <p className="text-xs text-muted-foreground">
        {format(parseISO(review.created_at), "MMM d, yyyy")}
      </p>
    </Card>
  );
}

function ReviewsSection({ reviews }: { reviews: DoctorReview[] }) {
  const { t } = useTranslation();

  if (reviews.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <SectionTitle>
        {t("doctor.reviews", { defaultValue: "Reviews" })}
      </SectionTitle>
      <div className="flex flex-col gap-3">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}

function SocialLinks({ doctor }: { doctor: DoctorDetail }) {
  const { t } = useTranslation();

  const links = [
    { url: doctor.facebook_url, label: "Facebook" },
    { url: doctor.instagram_url, label: "Instagram" },
    { url: doctor.twitter_url, label: "Twitter" },
    { url: doctor.linkedin_url, label: "LinkedIn" },
  ].filter((l) => l.url);

  if (links.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <SectionTitle>
        {t("doctor.social", { defaultValue: "Social Links" })}
      </SectionTitle>
      <div className="flex flex-wrap gap-2">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-surface border border-border-default text-text-primary hover:bg-muted transition-colors"
          >
            {link.label}
            <ExternalLink size={12} />
          </a>
        ))}
      </div>
    </div>
  );
}

/* ───── Main Page ───── */

export default function DoctorDetailPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { data: doctor, isLoading, error } = useDoctorDetail(id ?? "");
  const isFavorite = useFavoritesStore((s) => s.isFavorite);
  const toggle = useFavoritesStore((s) => s.toggle);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size={32} />
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-text-secondary">
          {t("doctor.notFound", { defaultValue: "Doctor not found" })}
        </p>
        <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>
          {t("common.goBack", { defaultValue: "Go Back" })}
        </Button>
      </div>
    );
  }

  const isFav = isFavorite(doctor.id);

  return (
    <div className="flex flex-col gap-6 pb-24">
      <HeroSection
        doctor={doctor}
        isFav={isFav}
        onToggleFav={() => void toggle(doctor.id)}
        onBack={() => navigate(-1)}
      />

      <InfoSection doctor={doctor} />

      {doctor.bio && <BioSection bio={doctor.bio} />}

      <CategoriesSection categories={doctor.categories} />

      <ServicesSection services={doctor.services} />

      <ReviewsSection reviews={doctor.reviews} />

      <SocialLinks doctor={doctor} />

      {/* Floating CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface/80 backdrop-blur-md border-t border-border-default z-30">
        <div className="max-w-2xl mx-auto">
          <Button
            fullWidth
            onClick={() =>
              navigate("/booking", {
                state: {
                  doctorId: doctor.id,
                  doctorName: doctor.name,
                  services: doctor.services,
                },
              })
            }
          >
            {t("doctor.bookAppointment", {
              defaultValue: "Book Appointment",
            })}
          </Button>
        </div>
      </div>
    </div>
  );
}
