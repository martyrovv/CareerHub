import { Empty, Space } from "antd";
import type { Vacancy } from "../../entities/vacancy/model/types";
import VacancyCard from "../../entities/vacancy/ui/VacancyCard";

type VacancyListProps = {
  vacancies: Vacancy[];
  emptyText?: string;
};

function VacancyList({
  vacancies,
  emptyText = "Вакансии не найдены",
}: VacancyListProps) {
  if (vacancies.length === 0) {
    return <Empty description={emptyText} />;
  }
  return (
    <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
      {vacancies.map((vacancy) => (
        <VacancyCard key={vacancy.id} vacancy={vacancy} />
      ))}
    </Space>
  );
}

export default VacancyList;
