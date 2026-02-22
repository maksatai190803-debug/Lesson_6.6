import { useEffect, useState } from "react";
import { Card, Input, Select, List, Tag, Spin, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import api from "../api/axios";

const { Title } = Typography;
const { Option } = Select;

export default function Comments() {
  const [comments, setComments] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [commentsRes, postsRes] = await Promise.all([
        api.get("/comments"),
        api.get("/posts"),
      ]);
      setComments(commentsRes.data);
      setPosts(postsRes.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getPostTitle = (postId) => {
    const post = posts.find((p) => p.id === postId);
    return post ? post.title : "Unknown";
  };

  const filtered = comments.filter((comment) => {
    const query = search.toLowerCase();
    const matchesSearch =
      comment.name.toLowerCase().includes(query) ||
      comment.email.toLowerCase().includes(query) ||
      comment.body.toLowerCase().includes(query);
    const matchesPost = selectedPost ? comment.postId === selectedPost : true;
    return matchesSearch && matchesPost;
  });

  if (loading) return <Spin size="large" style={{ display: "block", margin: "100px auto" }} />;

  return (
    <div>
      <Title level={2}>Comments</Title>

      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        <Input
          placeholder="Search comments..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1 }}
          size="large"
          allowClear
        />
        <Select
          placeholder="Filter by post"
          allowClear
          onChange={(value) => setSelectedPost(value)}
          style={{ width: 300 }}
          size="large"
          showSearch
          optionFilterProp="children"
        >
          {posts.map((post) => (
            <Option key={post.id} value={post.id}>
              {post.id}. {post.title.slice(0, 40)}...
            </Option>
          ))}
        </Select>
      </div>

      <List
        dataSource={filtered}
        renderItem={(comment) => (
          <List.Item>
            <Card
              title={comment.name}
              extra={<Tag color="green">{comment.email}</Tag>}
              style={{ width: "100%" }}
              hoverable
            >
              <p>{comment.body}</p>
              <Tag color="orange">Post: {getPostTitle(comment.postId).slice(0, 50)}</Tag>
            </Card>
          </List.Item>
        )}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
}
