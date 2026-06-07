import { Button, Card, Space, Tag, Typography } from "antd";
import { Link, useParams } from "react-router-dom";
import { mockVacancies } from "../data/mockVacancies";
import { formatSalary } from "../entities/vacancy/model/helpers";
import {
  employmentLabels,
  experienceLabels,
} from "../entities/vacancy/model/constants";
import { useFavoritesStore } from "../features/add-to-favorites/model/useFavoritesStore";
import { useApplicationsStore } from "../features/apply-to-vacancy/model/useApplicationsStore";

const { Title, Paragraph, Text } = Typography;

function VacancyDetailsPage() {
  const { id } = useParams();

  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = useFavoritesStore((state) =>
    id ? state.isFavorite(id) : false,
  );
  const applyToVacancy = useApplicationsStore((state) => state.applyToVacancy);
  const hasApplied = useApplicationsStore((state) =>
    id ? state.hasApplied(id) : false,
  );

  const vacancy = mockVacancies.find((v) => v.id === id);

  if (!vacancy) {
    return <div>Вакансия не найдена</div>;
  }

  return (
    <Card>
      <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
        <Title level={1}>{vacancy.title}</Title>

        <Text strong>{formatSalary(vacancy.salaryFrom, vacancy.salaryTo)}</Text>

        <Paragraph>
          {vacancy.companyName} · {vacancy.city}
        </Paragraph>

        <Space wrap>
          <Tag>{experienceLabels[vacancy.experience]}</Tag>
          <Tag>{employmentLabels[vacancy.employment]}</Tag>
        </Space>

        <Paragraph>{vacancy.description}</Paragraph>

        <Space wrap>
          {vacancy.skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </Space>

        <Space>
          <Link to="/vacancies">
            <Button>Назад к вакансиям</Button>
          </Link>
          <Button
            type="primary"
            disabled={hasApplied}
            onClick={() => applyToVacancy(vacancy.id)}
          >
            {hasApplied ? "Вы уже откликнулись" : "Откликнуться"}
          </Button>
          <Button onClick={() => toggleFavorite(vacancy.id)}>
            {isFavorite ? "В избранном" : "Добавить в избранное"}
          </Button>
        </Space>
      </Space>
    </Card>
  );
}

export default VacancyDetailsPage;
