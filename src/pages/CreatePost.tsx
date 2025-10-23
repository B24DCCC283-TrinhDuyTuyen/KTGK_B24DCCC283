import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { Post } from "../types/Post";
import { samplePosts } from "../data/samplePosts";

const CreatePost = () => {
  const navigate = useNavigate();

  const handleSubmit = (data: Omit<Post, "id" | "date">) => {
    const newPost = {
      id: samplePosts.length + 1,
      ...data,
      date: new Date().toISOString().split("T")[0],
    };
    samplePosts.push(newPost);
    window.alert("Đăng bài thành công!");
    navigate("/");
  };

  return <PostForm onSubmit={handleSubmit} onCancel={() => navigate("/")} />;
};

export default CreatePost;
