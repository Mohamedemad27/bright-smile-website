import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { ArrowLeft, Heart } from "lucide-react";

import { LoadingSpinner, ErrorDisplay, EmptyState } from "@/shared/components";
import { Card, StarRating } from "@/shared/ui";
import { useFavoritesStore } from "@/stores/favorites-store";
import type { Doctor } from "@/features/doctors/types";

/* ───── Favorite Doctor Card ───── */

function FavoriteDoctorCard({ doctor }: { doctor: Doctor }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const toggle = useFavoritesStore((s) => s.toggle);
  const isFavorite = useFavoritesStore((s) => s.isFavorite);
  const liked = isFavorite(doctor.id);

  return (
    <Card
      padding="p-4"
      className="flex flex-col gap-3 relative"
      onClick={() => navigate(`/doctor/${doctor.id}`)}
    >
      {/* Favorite heart */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          void toggle(doctor.id);
        }}
        className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-muted transition-colors cursor-pointer z-10"
        aria-label={
          liked
            ? t("common.unfavorite", { defaultValue: "Remove from favorites" })
            : t("common.favorite", { defaultValue: "Add to favorites" })
        }
      >
        <Heart
          size={18}
          className={
            liked
              ? "fill-danger text-danger"
              : "fill-none text-muted-foreground"
          }
        />
      </button>

      {/* Doctor image */}
      <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center overflow-hidden mx-auto">
        {doctor.profile_image_url ? (
          <img
            src={doctor.profile_image_url}
            alt={doctor.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-xl font-bold text-primary">
            {doctor.name.charAt(0)}
          </span>
        )}
      </div>

      {/* Name & rating */}
      <div className="text-center">
        <p className="text-sm font-semibold text-text-primary font-heading truncate">
          {doctor.name}
        </p>
        <div className="flex items-center justify-center gap-1 mt-1">
          <StarRating value={Math.round(doctor.rating)} size={14} />
          <span className="text-xs text-text-secondary">
            {Number(doctor.rating).toFixed(1)}
          </span>
        </div>
      </div>
    </Card>
  );
}

/* ───── Main Page ───── */

export default function FavoritesPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const favoriteDoctors = useFavoritesStore((s) => s.favoriteDoctors);
  const status = useFavoritesStore((s) => s.status);
  const fetchFavorites = useFavoritesStore((s) => s.fetchFavorites);

  useEffect(() => {
    void fetchFavorites();
  }, [fetchFavorites]);

  return (
    <div className="flex flex-col gap-5 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-muted transition-colors cursor-pointer"
          aria-label={t("common.back", { defaultValue: "Go back" })}
        >
          <ArrowLeft size={20} className="text-text-primary" />
        </button>
        <h1 className="text-2xl font-bold font-heading text-text-primary">
          {t("favorites.title", { defaultValue: "Favorites" })}
        </h1>
      </div>

      {/* Content */}
      {status === "loading" ? (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size={32} />
        </div>
      ) : status === "error" ? (
        <ErrorDisplay
          message={t("favorites.loadError", {
            defaultValue: "Failed to load favorites",
          })}
          onRetry={() => void fetchFavorites()}
        />
      ) : favoriteDoctors.length === 0 ? (
        <EmptyState
          icon={<Heart size={28} />}
          title={t("favorites.empty", { defaultValue: "No favorites yet" })}
          description={t("favorites.emptyDesc", {
            defaultValue:
              "Tap the heart icon on any doctor to save them to your favorites.",
          })}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favoriteDoctors.map((doctor) => (
            <FavoriteDoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}
    </div>
  );
}
