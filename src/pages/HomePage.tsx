import { Space } from "antd";
import HomeHero from "../widgets/HomeHero/HomeHero";
import HomeStats from "../widgets/HomeStats/HomeStats";

function HomePage() {
  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <HomeHero />
      <HomeStats />
    </Space>
  );
}

export default HomePage;
