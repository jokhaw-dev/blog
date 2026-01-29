import { Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import Author from "@/pages/Author";
import Category from "@/pages/Category";
import Post from "@/pages/Post";
import PostDetail from "./pages/PostDetail";
import PageNotFound from "./pages/PageNotFound";

export default function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Author />} />
        <Route path="/categories" element={<Category />} />
        <Route path="/posts" element={<Post />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </DashboardLayout>
  );
}