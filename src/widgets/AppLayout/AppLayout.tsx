import { Layout, Menu } from "antd";
import { Outlet, Link } from "react-router-dom";
import "./AppLayout.css";

const { Header, Content } = Layout;

function AppLayout() {
  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <Link to="/" className="app-logo">
          CareerHub
        </Link>
        <Menu
          mode="horizontal"
          items={[
            {
              key: "vacancies",
              label: <Link to="/vacancies">Вакансии</Link>,
            },
            {
              key: "favorites",
              label: <Link to="/favorites">Избранные</Link>,
            },
            {
              key: "applications",
              label: <Link to="/applications">Отклики</Link>,
            },
            {
              key: "profile",
              label: <Link to="/profile">Профиль</Link>,
            },
          ]}
        />
      </Header>

      <Content className="app-content">
        <Outlet />
      </Content>
    </Layout>
  );
}

export default AppLayout;
