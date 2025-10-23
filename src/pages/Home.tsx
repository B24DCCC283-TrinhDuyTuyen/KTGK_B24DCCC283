import { useState } from "react";
import { Post } from "../types/Post";
import PostCard from "../components/PostCard";
import { samplePosts } from "../data/samplePosts";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [posts, setPosts] = useState<Post[]>(samplePosts);
  const [filter, setFilter] = useState("");
  const navigate = useNavigate();

  const handleDelete = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Tổng số bài viết: {filtered.length}</h2>
        <button onClick={() => navigate("/create")} className="bg-blue-600 text-white px-3 py-1 rounded">
          Viết bài mới
        </button>
      </div>

      <input
        type="text"
        placeholder="Tìm kiếm theo tiêu đề..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border p-2 w-full rounded mb-4"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default Home;
