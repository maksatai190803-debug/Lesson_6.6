import { useEffect, useState } from "react";
import { Card, Input, Select, List, Tag, Spin, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import api from "../api/axios";

const { Title } = Typography;
const { Option } = Select;

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [postsRes, usersRes] = await Promise.all([
        api.get("/posts"),
        api.get("/users"),
      ]);
      setPosts(postsRes.data);
      setUsers(usersRes.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getUserName = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user ? user.name : "Unknown";
  };

  const filtered = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.body.toLowerCase().includes(search.toLowerCase());
    const matchesUser = selectedUser ? post.userId === selectedUser : true;
    return matchesSearch && matchesUser;
  });

  if (loading) return <Spin size="large" style={{ display: "block", margin: "100px auto" }} />;

  return (
    <div>
      <Title level={2}>Posts</Title>

      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <Input
          placeholder="Search posts..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1 }}
          size="large"
          allowClear
        />
        <Select
          placeholder="Filter by user"
          allowClear
          onChange={(value) => setSelectedUser(value)}
          style={{ width: 250 }}
          size="large"
        >
          {users.map((user) => (
            <Option key={user.id} value={user.id}>
              {user.name}
            </Option>
          ))}
        </Select>
      </div>

      <List
        grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2, xl: 3 }}
        dataSource={filtered}
        renderItem={(post) => (
          <List.Item>
            <Card
              title={post.title}
              extra={<Tag color="blue">{getUserName(post.userId)}</Tag>}
              hoverable
            >
              <p>{post.body}</p>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
}
