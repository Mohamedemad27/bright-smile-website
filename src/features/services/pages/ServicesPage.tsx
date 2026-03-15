import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import {
  Search,
  SlidersHorizontal,
  Heart,
  X,
} from "lucide-react";

import { GlassCard, LoadingSpinner, EmptyState } from "@/shared/components";
import { Card, StarRating, Button, Modal, Input } from "@/shared/ui";
import { useCategories, useServiceDoctors } from "@/features/services/hooks";
import { useFavoritesStore } from "@/stores/favorites-store";
import type { Doctor } from "@/features/doctors/types";

/* ───── Category pills ───── */

function CategoryPills({
  categories,
  active,
  onSelect,
}: {
  categories: { id: string; name: string }[];
  active: string;
  onSelect: (id: string) => void;
}) {
  const { t } = useTranslation();

  const all = [
    { id: "all", name: t("services.allCategories", { defaultValue: "All" }) },
    ...categories,
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {all.map((cat) => {
        const isActive = cat.id === active;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={[
              "shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
              isActive
                ? "bg-primary text-white shadow-button"
                : "bg-surface border border-border-default text-text-secondary hover:bg-muted",
            ].join(" ")}
          >
            {cat.name}
          </button>
        );
      })}
    </div>
  );
}

/* ───── Search bar ───── */

function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const { t } = useTranslation();
  const [local, setLocal] = useState(value);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const handleChange = useCallback(
    (v: string) => {
      setLocal(v);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => onChange(v), 300);
    },
    [onChange],
  );

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div className="relative">
      <Input
        value={local}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={t("services.searchPlaceholder", {
          defaultValue: "Search doctors...",
        })}
        leftIcon={<Search size={18} />}
        rightIcon={
          local ? (
            <button
              onClick={() => handleChange("")}
              className="pointer-events-auto cursor-pointer"
              aria-label={t("common.clear", { defaultValue: "Clear" })}
            >
              <X size={16} />
            </button>
          ) : undefined
        }
      />
    </div>
  );
}

/* ───── Filter modal ───── */

interface Filters {
  minRating: number;
  category: string;
  favoritesOnly: boolean;
}

function FilterPanel({
  open,
  onClose,
  filters,
  onApply,
  categories,
}: {
  open: boolean;
  onClose: () => void;
  filters: Filters;
  onApply: (f: Filters) => void;
  categories: { id: string; name: string }[];
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(filters);

  useEffect(() => {
    if (open) setDraft(filters);
  }, [open, filters]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t("services.filters", { defaultValue: "Filters" })}
    >
      <div className="flex flex-col gap-5">
        {/* Min rating */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text-primary font-heading">
            {t("services.minRating", { defaultValue: "Minimum Rating" })}
          </label>
          <StarRating
            value={draft.minRating}
            onChange={(v) => setDraft((d) => ({ ...d, minRating: v }))}
            size={28}
          />
        </div>

        {/* Category */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text-primary font-heading">
            {t("services.category", { defaultValue: "Category" })}
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              {
                id: "all",
                name: t("services.allCategories", { defaultValue: "All" }),
              },
              ...categories,
            ].map((cat) => {
              const active = draft.category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() =>
                    setDraft((d) => ({ ...d, category: cat.id }))
                  }
                  className={[
                    "px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "bg-primary text-white"
                      : "bg-surface border border-border-default text-text-secondary hover:bg-muted",
                  ].join(" ")}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Favorites only */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={draft.favoritesOnly}
            onChange={(e) =>
              setDraft((d) => ({ ...d, favoritesOnly: e.target.checked }))
            }
            className="w-5 h-5 rounded border-border-default text-primary accent-primary cursor-pointer"
          />
          <span className="text-sm text-text-primary">
            {t("services.favoritesOnly", {
              defaultValue: "Favorites only",
            })}
          </span>
        </label>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1"
            onClick={() => {
              onApply({ minRating: 0, category: "all", favoritesOnly: false });
              onClose();
            }}
          >
            {t("services.clearFilters", { defaultValue: "Clear" })}
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
          >
            {t("services.applyFilters", { defaultValue: "Apply" })}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

/* ───── Doctor card ───── */

function DoctorCard({ doctor }: { doctor: Doctor }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const isFavorite = useFavoritesStore((s) => s.isFavorite);
  const toggle = useFavoritesStore((s) => s.toggle);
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

/* ───── Main page ───── */

export default function ServicesPage() {
  const { t } = useTranslation();
  const { data: categories = [], isLoading: catLoading } = useCategories();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    minRating: 0,
    category: "all",
    favoritesOnly: false,
  });

  const isFavorite = useFavoritesStore((s) => s.isFavorite);

  // Build API params from active category
  const apiParams = useMemo(
    () => ({
      category: activeCategory !== "all" ? activeCategory : undefined,
      search: search || undefined,
    }),
    [activeCategory, search],
  );

  const { data: doctors = [], isLoading: docLoading } =
    useServiceDoctors(apiParams);

  // Sync filter modal category with pills
  useEffect(() => {
    if (filters.category !== activeCategory) {
      setActiveCategory(filters.category);
    }
  }, [filters.category]);

  // Apply local filters (rating, favorites only)
  const filteredDoctors = useMemo(() => {
    let result = doctors;

    if (filters.minRating > 0) {
      result = result.filter((d) => d.rating >= filters.minRating);
    }

    if (filters.favoritesOnly) {
      result = result.filter((d) => isFavorite(d.id));
    }

    return result;
  }, [doctors, filters, isFavorite]);

  // Sync filter modal category with active category
  const handleCategorySelect = useCallback((id: string) => {
    setActiveCategory(id);
    setFilters((f) => ({ ...f, category: id }));
  }, []);

  const hasActiveFilters =
    filters.minRating > 0 || filters.favoritesOnly;

  return (
    <div className="flex flex-col gap-5 pb-8">
      {/* Header */}
      <h1 className="text-2xl font-bold font-heading text-text-primary">
        {t("services.title", { defaultValue: "Find a Doctor" })}
      </h1>

      {/* Search + filter button */}
      <div className="flex gap-3 items-start">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <button
          onClick={() => setFilterOpen(true)}
          className={[
            "shrink-0 flex items-center justify-center w-[52px] h-[52px] rounded-2xl border transition-colors cursor-pointer",
            hasActiveFilters
              ? "bg-primary text-white border-primary"
              : "bg-surface text-text-secondary border-border-default hover:bg-muted",
          ].join(" ")}
          aria-label={t("services.filters", { defaultValue: "Filters" })}
        >
          <SlidersHorizontal size={20} />
        </button>
      </div>

      {/* Category pills */}
      {catLoading ? (
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-9 w-20 rounded-full bg-muted animate-pulse shrink-0"
            />
          ))}
        </div>
      ) : (
        <CategoryPills
          categories={categories}
          active={activeCategory}
          onSelect={handleCategorySelect}
        />
      )}

      {/* Doctor grid */}
      {docLoading ? (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size={32} />
        </div>
      ) : filteredDoctors.length === 0 ? (
        <EmptyState
          icon={<Search size={28} />}
          title={t("services.noDoctors", {
            defaultValue: "No doctors found",
          })}
          description={t("services.noDoctorsDesc", {
            defaultValue:
              "Try adjusting your search or filters to find what you're looking for.",
          })}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}

      {/* Filter modal */}
      <FilterPanel
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onApply={(f) => {
          setFilters(f);
          if (f.category !== activeCategory) {
            setActiveCategory(f.category);
          }
        }}
        categories={categories}
      />
    </div>
  );
}
