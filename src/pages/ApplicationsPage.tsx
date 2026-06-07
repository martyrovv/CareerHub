import { Typography } from "antd";
import { mockVacancies } from "../data/mockVacancies";
import VacancyList from "../widgets/VacancyList/VacancyList";
import { useApplicationsStore } from "../features/apply-to-vacancy/model/useApplicationsStore";

const { Title } = Typography;

function ApplicationsPage() {
  const appliedVacancyIds = useApplicationsStore(
    (state) => state.appliedVacancyIds,
  );

  const appliedVacancies = mockVacancies.filter((vacancy) =>
    appliedVacancyIds.includes(vacancy.id),
  );

  return (
    <div>
      <Title level={1}>Мои отклики</Title>
      <VacancyList
        vacancies={appliedVacancies}
        emptyText="Вы пока не откликались на вакансии"
      />
    </div>
  );
}

export default ApplicationsPage;
