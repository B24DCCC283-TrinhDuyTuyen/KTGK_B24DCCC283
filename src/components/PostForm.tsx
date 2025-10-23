import { useState } from "react";
import { Post } from "../types/Post";

interface Props {
  initialData?: Post;
  onSubmit: (data: Omit<Post, "id" | "date">) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

const PostForm = ({ initialData, onSubmit, onCancel, isEdit }: Props) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    author: initialData?.author || "",
    thumbnail: initialData?.thumbnail || "",
    content: initialData?.content || "",
    category: initialData?.category || "Công nghệ",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.title.length < 10)
      return alert("Tiêu đề phải ít nhất 10 ký tự!");
    if (formData.author.length < 3)
      return alert("Tên tác giả phải ít nhất 3 ký tự!");
    if (formData.content.length < 50)
      return alert("Nội dung phải ít nhất 50 ký tự!");

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mt-6 flex flex-col gap-3">
      <input
        type="text"
        placeholder="Tiêu đề"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        className="border p-2 rounded"
      />
      <input
        type="text"
        placeholder="Tác giả"
        value={formData.author}
        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
        className="border p-2 rounded"
      />
      <input
        type="text"
        placeholder="URL ảnh thumbnail"
        value={formData.thumbnail}
        onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
        className="border p-2 rounded"
      />
      <select
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        className="border p-2 rounded"
      >
        <option>Công nghệ</option>
        <option>Du lịch</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select>
      <textarea
        rows={10}
        placeholder="Nội dung bài viết"
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        className="border p-2 rounded"
      ></textarea>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="bg-gray-300 px-3 py-1 rounded">
          Hủy
        </button>
        <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">
          {isEdit ? "Cập nhật" : "Đăng bài"}
        </button>
      </div>
    </form>
  );
};

export default PostForm;
