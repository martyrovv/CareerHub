import { Card, Col, Row, Typography } from "antd";

const { Title, Text } = Typography;

function HomeStats() {
  return (
    <section>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Title level={3}>1 240</Title>
            <Text>активных вакансий</Text>
          </Card>
        </Col>

        <Col span={8}>
          <Card>
            <Title level={3}>320</Title>
            <Text>компаний</Text>
          </Card>
        </Col>

        <Col span={8}>
          <Card>
            <Title level={3}>15</Title>
            <Text>городов</Text>
          </Card>
        </Col>
      </Row>
    </section>
  );
}

export default HomeStats;
