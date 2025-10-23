import { useNavigate, useParams } from "react-router-dom";
import { samplePosts } from "../data/samplePosts";

const PostDetail = () => {
  const { id } = useParams();
  const post = samplePosts.find((p) => p.id === Number(id));
  const navigate = useNavigate();

  if (!post) return <p className="p-6">Bài viết không tồn tại.</p>;

  return (
    <div className="p-6">
      <img src={post.thumbnail} alt={post.title} className="w-full max-h-96 object-cover rounded" />
      <h1 className="text-2xl font-bold mt-4">{post.title}</h1>
      <p className="text-gray-600">{post.author} - {post.date}</p>
      <p className="mt-4">{post.content}</p>

      <div className="flex gap-3 mt-6">
        <button onClick={() => navigate(-1)} className="bg-gray-300 px-3 py-1 rounded">Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)} className="bg-yellow-500 text-white px-3 py-1 rounded">
          Chỉnh sửa
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
