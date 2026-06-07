import { create } from "zustand";
import { persist } from "zustand/middleware";

type ApplicationsState = {
  appliedVacancyIds: string[];
  applyToVacancy: (vacancyId: string) => void;
  hasApplied: (vacancyId: string) => boolean;
};

export const useApplicationsStore = create<ApplicationsState>()(
  persist(
    (set, get) => ({
      appliedVacancyIds: [],

      applyToVacancy: (vacancyId) => {
        const { appliedVacancyIds } = get();

        if (appliedVacancyIds.includes(vacancyId)) {
          return;
        }

        set({
          appliedVacancyIds: [...appliedVacancyIds, vacancyId],
        });
      },

      hasApplied: (vacancyId) => {
        return get().appliedVacancyIds.includes(vacancyId);
      },
    }),
    {
      name: "careerhub-applications",
    },
  ),
);
