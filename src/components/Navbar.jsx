import { Menu } from "antd";
import { FileTextOutlined, UserOutlined, CommentOutlined } from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { key: "/posts", icon: <FileTextOutlined />, label: "Posts" },
    { key: "/users", icon: <UserOutlined />, label: "Users" },
    { key: "/comments", icon: <CommentOutlined />, label: "Comments" },
  ];

  return (
    <Menu
      mode="horizontal"
      selectedKeys={[location.pathname]}
      items={items}
      onClick={({ key }) => navigate(key)}
      style={{ marginBottom: 24 }}
    />
  );
}
