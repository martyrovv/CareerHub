import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesState = {
  favoriteVacancyIds: string[];
  toggleFavorite: (vacancyId: string) => void;
  isFavorite: (vacancyId: string) => boolean;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteVacancyIds: [],

      toggleFavorite: (vacancyId) => {
        const { favoriteVacancyIds } = get();

        if (favoriteVacancyIds.includes(vacancyId)) {
          set({
            favoriteVacancyIds: favoriteVacancyIds.filter(
              (id) => id !== vacancyId,
            ),
          });
          return;
        }

        set({
          favoriteVacancyIds: [...favoriteVacancyIds, vacancyId],
        });
      },

      isFavorite: (vacancyId) => {
        return get().favoriteVacancyIds.includes(vacancyId);
      },
    }),
    {
      name: "careerhub-favorites",
    },
  ),
);
