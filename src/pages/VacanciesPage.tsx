import { Input, Space, Typography } from "antd";
import { mockVacancies } from "../data/mockVacancies";
import VacancyList from "../widgets/VacancyList/VacancyList";
import { useState } from "react";

const { Title, Text } = Typography;

function VacanciesPage() {
  const [searchValue, setSearchValue] = useState("");

  const filteredVacancies = mockVacancies.filter((vacancy) => {
    const search = searchValue.toLowerCase();

    return (
      vacancy.title.toLowerCase().includes(search) ||
      vacancy.companyName.toLowerCase().includes(search) ||
      vacancy.city.toLowerCase().includes(search) ||
      vacancy.skills.some((skill) => skill.toLowerCase().includes(search))
    );
  });
  return (
    <Space orientation="vertical" size="large" style={{ width: "100%" }}>
      <Title level={1}>Вакансии</Title>

      <Input.Search
        size="large"
        placeholder="Должность, компания или навык"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />

      <Text type="secondary">Найдено вакансий: {filteredVacancies.length}</Text>

      <VacancyList vacancies={filteredVacancies} />
    </Space>
  );
}

export default VacanciesPage;
