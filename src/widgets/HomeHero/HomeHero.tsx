import { Button, Input, Space, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

function HomeHero() {
  return (
    <section>
      <Space direction="vertical" size="large">
        <div>
          <Title level={1}>Найди работу, которая подходит тебе</Title>
          <Paragraph>
            CareerHub помогает искать вакансии, сохранять интересные предложения
            и отслеживать отклики в одном месте.
          </Paragraph>
        </div>
        <Space.Compact>
          <Input size="large" placeholder="Должность, компания или навык" />
          <Button type="primary" size="large" icon={<SearchOutlined />}>
            Найти
          </Button>
        </Space.Compact>
      </Space>
    </section>
  );
}

export default HomeHero;
