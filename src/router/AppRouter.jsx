import { Route, Routes, Navigate } from "react-router-dom";
import Posts from "../pages/Posts";
import Users from "../pages/Users";
import Comments from "../pages/Comments";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/posts" />} />
      <Route path="/posts" element={<Posts />} />
      <Route path="/users" element={<Users />} />
      <Route path="/comments" element={<Comments />} />
    </Routes>
  );
}
