import { BrowserRouter } from "react-router-dom";
import { Layout } from "antd";
import Navbar from "./components/Navbar";
import AppRouter from "./router/AppRouter";

const { Header, Content } = Layout;

function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: "100vh" }}>
        <Header style={{ background: "#fff", padding: 0 }}>
          <Navbar />
        </Header>
        <Content style={{ padding: "24px 48px" }}>
          <AppRouter />
        </Content>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
