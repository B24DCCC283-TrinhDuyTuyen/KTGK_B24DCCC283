import { Post } from "../types/Post";
import { useNavigate } from "react-router-dom";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard = ({ post, onDelete }: Props) => {
  const navigate = useNavigate();

  return (
    <div className="border rounded-lg p-3 shadow hover:shadow-lg transition">
      <img
        src={post.thumbnail}
        alt={post.title}
        className="rounded w-full h-40 object-cover"
      />
      <h2 className="font-bold text-lg mt-2">{post.title}</h2>
      <p className="text-sm text-gray-600">
        {post.author} - {post.date}
      </p>
      <p className="mt-2 text-gray-700">
        {post.content.substring(0, 100)}...
      </p>
      <div className="flex justify-between mt-3">
        <button
          onClick={() => navigate(`/posts/${post.id}`)}
          className="text-blue-500"
        >
          Đọc thêm
        </button>
        <button
          onClick={() => {
            if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) onDelete(post.id);
          }}
          className="text-red-500"
        >
          Xóa
        </button>
      </div>
    </div>
  );
};

export default PostCard;
