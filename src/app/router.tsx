import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import VacancyDetailsPage from "../pages/VacancyDetailsPage";
import FavoritesPage from "../pages/FavoritesPage";
import VacanciesPage from "../pages/VacanciesPage";
import ProfilePage from "../pages/ProfilePage";
import ApplicationsPage from "../pages/ApplicationsPage";
import AppLayout from "../widgets/AppLayout/AppLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "vacancies/:id",
        element: <VacancyDetailsPage />,
      },
      {
        path: "favorites",
        element: <FavoritesPage />,
      },
      {
        path: "vacancies",
        element: <VacanciesPage />,
      },
      {
        path: "profile",
        element: <ProfilePage />,
      },
      {
        path: "applications",
        element: <ApplicationsPage />,
      },
    ],
  },
]);
