import { create } from "zustand";
import { apiClient } from "@/core/api/api-client";
import { ENDPOINTS } from "@/core/api/endpoints";
import type { Doctor, PaginatedResponse } from "@/core/types";

type FavoritesStatus = "idle" | "loading" | "success" | "error";

interface FavoritesState {
  favoriteIds: Set<string>;
  favoriteDoctors: Doctor[];
  status: FavoritesStatus;

  fetchIds: () => Promise<void>;
  fetchFavorites: () => Promise<void>;
  toggle: (doctorId: string) => Promise<void>;
  isFavorite: (doctorId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: new Set<string>(),
  favoriteDoctors: [],
  status: "idle",

  fetchIds: async () => {
    try {
      const data = await apiClient.get<{ ids: string[] }>(ENDPOINTS.favoriteIds);
      set({ favoriteIds: new Set(data.ids) });
    } catch {
      // Silently fail — non-critical
    }
  },

  fetchFavorites: async () => {
    set({ status: "loading" });
    try {
      const data = await apiClient.get<PaginatedResponse<Doctor>>(ENDPOINTS.favorites);
      const ids = new Set(data.results.map((d) => d.id));
      set({ favoriteDoctors: data.results, favoriteIds: ids, status: "success" });
    } catch {
      set({ status: "error" });
    }
  },

  toggle: async (doctorId: string) => {
    const { favoriteIds, favoriteDoctors } = get();
    const wasFavorite = favoriteIds.has(doctorId);

    // Optimistic update
    const nextIds = new Set(favoriteIds);
    if (wasFavorite) {
      nextIds.delete(doctorId);
      set({
        favoriteIds: nextIds,
        favoriteDoctors: favoriteDoctors.filter((d) => d.id !== doctorId),
      });
    } else {
      nextIds.add(doctorId);
      set({ favoriteIds: nextIds });
    }

    try {
      await apiClient.post(ENDPOINTS.favoriteToggle(doctorId));
    } catch {
      // Revert on failure
      if (wasFavorite) {
        const revertIds = new Set(get().favoriteIds);
        revertIds.add(doctorId);
        set({ favoriteIds: revertIds });
      } else {
        const revertIds = new Set(get().favoriteIds);
        revertIds.delete(doctorId);
        set({ favoriteIds: revertIds });
      }
    }
  },

  isFavorite: (doctorId: string) => {
    return get().favoriteIds.has(doctorId);
  },
}));
