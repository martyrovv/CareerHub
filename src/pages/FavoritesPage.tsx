import { mockVacancies } from "../data/mockVacancies";
import { useFavoritesStore } from "../features/add-to-favorites/model/useFavoritesStore";
import { Typography } from "antd";
import VacancyList from "../widgets/VacancyList/VacancyList";

const { Title } = Typography;

function FavoritesPage() {
  const favoriteVacancyIds = useFavoritesStore(
    (state) => state.favoriteVacancyIds,
  );

  const favoriteVacancies = mockVacancies.filter((vacancy) =>
    favoriteVacancyIds.includes(vacancy.id),
  );

  return (
    <div>
      <Title level={1}>Избранное</Title>
      <VacancyList
        vacancies={favoriteVacancies}
        emptyText="В избранном пока нет вакансий"
      />
    </div>
  );
}

export default FavoritesPage;
