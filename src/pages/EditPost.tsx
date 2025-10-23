import { useNavigate, useParams } from "react-router-dom";
import PostForm from "../components/PostForm";
import { samplePosts } from "../data/samplePosts";
import { Post } from "../types/Post";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = samplePosts.find((p) => p.id === Number(id));

  if (!post) return <p className="p-6">Bài viết không tồn tại.</p>;

  const handleSubmit = (data: Omit<Post, "id" | "date">) => {
    post.title = data.title;
    post.author = data.author;
    post.thumbnail = data.thumbnail;
    post.category = data.category;
    post.content = data.content;
    alert("Cập nhật thành công!");
    navigate(`/posts/${id}`);
  };

  return (
    <PostForm
      initialData={post}
      onSubmit={handleSubmit}
      onCancel={() => navigate(`/posts/${id}`)}
      isEdit
    />
  );
};

export default EditPost;
