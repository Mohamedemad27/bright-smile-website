import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Heart, ChevronRight } from "lucide-react";

import { SectionTitle } from "@/shared/components";
import { Card, StarRating } from "@/shared/ui";
import { useTopDoctors } from "@/features/doctors/hooks";
import { useFavoritesStore } from "@/stores/favorites-store";

function DoctorCardSkeleton() {
  return (
    <div className="shrink-0 w-44 rounded-2xl border border-border-default bg-surface p-4 animate-pulse">
      <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-3" />
      <div className="h-4 bg-muted rounded w-3/4 mx-auto mb-2" />
      <div className="h-3 bg-muted rounded w-1/2 mx-auto" />
    </div>
  );
}

export function TopDoctors() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: doctors, isLoading } = useTopDoctors();
  const isFavorite = useFavoritesStore((s) => s.isFavorite);
  const toggle = useFavoritesStore((s) => s.toggle);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <SectionTitle>
          {t("home.topDoctors.title", { defaultValue: "Top Doctors" })}
        </SectionTitle>
        <button
          onClick={() => navigate("/services")}
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary hover:underline cursor-pointer"
        >
          {t("home.topDoctors.seeAll", { defaultValue: "See All" })}
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <DoctorCardSkeleton key={i} />
            ))
          : doctors?.map((doctor) => {
              const liked = isFavorite(doctor.id);

              return (
                <Card
                  key={doctor.id}
                  padding="p-4"
                  className="shrink-0 w-44 flex flex-col items-center gap-2 relative"
                  onClick={() => navigate(`/doctor/${doctor.id}`)}
                >
                  {/* Favorite heart */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      void toggle(doctor.id);
                    }}
                    className="absolute top-2 right-2 p-1 rounded-full hover:bg-muted transition-colors cursor-pointer"
                    aria-label={
                      liked
                        ? t("common.unfavorite", {
                            defaultValue: "Remove from favorites",
                          })
                        : t("common.favorite", {
                            defaultValue: "Add to favorites",
                          })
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
                  <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center overflow-hidden">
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

                  <p className="text-sm font-semibold text-text-primary font-heading text-center truncate w-full">
                    {doctor.name}
                  </p>

                  <StarRating value={Math.round(doctor.rating)} size={14} />
                </Card>
              );
            })}
      </div>
    </div>
  );
}
