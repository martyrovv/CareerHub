import type { Vacancy } from "../model/types";
import { Button, Card, Space, Tag, Typography } from "antd";
import { formatSalary } from "../model/helpers";
import { employmentLabels, experienceLabels } from "../model/constants";
import { Link } from "react-router-dom";
import { useFavoritesStore } from "../../../features/add-to-favorites/model/useFavoritesStore";

const { Title, Text, Paragraph } = Typography;

type VacancyCardProps = {
  vacancy: Vacancy;
};

function VacancyCard({ vacancy }: VacancyCardProps) {
  const isFavorite = useFavoritesStore((state) => state.isFavorite(vacancy.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <Card>
      <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
        <Title level={3}>{vacancy.title}</Title>

        <Text strong>{formatSalary(vacancy.salaryFrom, vacancy.salaryTo)}</Text>

        <Space wrap>
          <Tag>{experienceLabels[vacancy.experience]}</Tag>
          <Tag>{employmentLabels[vacancy.employment]}</Tag>
        </Space>

        <Paragraph>
          {vacancy.companyName} · {vacancy.city}
        </Paragraph>

        <Space wrap>
          {vacancy.skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </Space>

        <Space>
          <Button onClick={() => toggleFavorite(vacancy.id)}>
            {isFavorite ? "В избранном" : "В избранное"}
          </Button>

          <Link to={`/vacancies/${vacancy.id}`}>Подробнее</Link>
        </Space>
      </Space>
    </Card>
  );
}

export default VacancyCard;
