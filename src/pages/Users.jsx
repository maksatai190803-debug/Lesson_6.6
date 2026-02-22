import { useEffect, useState } from "react";
import { Card, Input, List, Spin, Typography, Descriptions } from "antd";
import { SearchOutlined, UserOutlined, MailOutlined, PhoneOutlined, GlobalOutlined } from "@ant-design/icons";
import api from "../api/axios";

const { Title } = Typography;

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      const res = await api.get("/users");
      setUsers(res.data);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const filtered = users.filter((user) => {
    const query = search.toLowerCase();
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.username.toLowerCase().includes(query) ||
      user.company.name.toLowerCase().includes(query)
    );
  });

  if (loading) return <Spin size="large" style={{ display: "block", margin: "100px auto" }} />;

  return (
    <div>
      <Title level={2}>Users</Title>

      <Input
        placeholder="Search users by name, email, username or company..."
        prefix={<SearchOutlined />}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 24 }}
        size="large"
        allowClear
      />

      <List
        grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2, xl: 3 }}
        dataSource={filtered}
        renderItem={(user) => (
          <List.Item>
            <Card title={<span><UserOutlined /> {user.name}</span>} hoverable>
              <Descriptions column={1} size="small">
                <Descriptions.Item label={<><MailOutlined /> Email</>}>
                  {user.email}
                </Descriptions.Item>
                <Descriptions.Item label={<><PhoneOutlined /> Phone</>}>
                  {user.phone}
                </Descriptions.Item>
                <Descriptions.Item label={<><GlobalOutlined /> Website</>}>
                  {user.website}
                </Descriptions.Item>
                <Descriptions.Item label="Company">
                  {user.company.name}
                </Descriptions.Item>
                <Descriptions.Item label="City">
                  {user.address.city}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
}
