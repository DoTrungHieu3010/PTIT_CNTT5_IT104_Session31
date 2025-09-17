import { useEffect, useState } from "react";
import axios from "axios";

interface Post {
  id: number;
  title: string;
  image: string;
  content: string;
  status: boolean;
}

export default function PostTable() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal thêm bài viết
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPost, setNewPost] = useState({
    title: "",
    image: "",
    content: "",
  });

  // Modal xác nhận chặn
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showBlockModal, setShowBlockModal] = useState(false);

  // Modal cảnh báo
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await axios.get<Post[]>("http://localhost:3000/posts");
      setPosts(res.data);
    } catch (err) {
      console.error("Lỗi khi tải dữ liệu:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Validate thêm mới
  const validate = (): boolean => {
    if (!newPost.title.trim()) {
      setError("Tên bài viết không được để trống");
      return false;
    }
    if (!newPost.image.trim()) {
      setError("Hình ảnh không được để trống");
      return false;
    }
    if (!newPost.content.trim()) {
      setError("Nội dung không được để trống");
      return false;
    }
    if (posts.some((p) => p.title === newPost.title.trim())) {
      setError("Tên bài viết không được phép trùng");
      return false;
    }
    setError(null);
    return true;
  };

  // Thêm bài viết
  const handleAddPost = async () => {
    if (!validate()) return;

    try {
      await axios.post("http://localhost:3000/posts", {
        ...newPost,
        status: true,
      });
      setShowAddModal(false);
      setNewPost({ title: "", image: "", content: "" });
      fetchPosts();
    } catch (err) {
      console.error("Lỗi khi thêm bài viết:", err);
    }
  };

  // Xử lý mở modal chặn
  const handleOpenBlockModal = (post: Post) => {
    setSelectedPost(post);
    setShowBlockModal(true);
  };

  // Xác nhận chặn/bỏ chặn
  const handleConfirmBlock = async () => {
    if (!selectedPost) return;
    try {
      await axios.patch(`http://localhost:3000/posts/${selectedPost.id}`, {
        status: !selectedPost.status,
      });
      setShowBlockModal(false);
      setSelectedPost(null);
      fetchPosts();
    } catch (error) {
      console.error("Lỗi khi cập nhật trạng thái:", error);
    }
  };

  return (
    <div>
      {/* Nút thêm mới */}
      <button
        onClick={() => setShowAddModal(true)}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Thêm mới bài viết
      </button>

      {/* Danh sách bài viết */}
      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <table className="table-auto border border-gray-300 w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Tiêu đề</th>
              <th className="p-2 border">Hình ảnh</th>
              <th className="p-2 border">Trạng thái</th>
              <th className="p-2 border">Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id} className="text-center">
                <td className="border p-2">{post.id}</td>
                <td className="border p-2">{post.title}</td>
                <td className="border p-2">
                  <img src={post.image} alt="" className="w-12 h-12 mx-auto" />
                </td>
                <td className="border p-2">
                  {post.status ? "Đã xuất bản" : "Ngừng xuất bản"}
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => handleOpenBlockModal(post)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Chặn
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal thêm bài viết */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded shadow-lg w-[500px]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Thêm mới bài viết</h2>
              <button onClick={() => setShowAddModal(false)}>✖</button>
            </div>

            <input
              type="text"
              placeholder="Tên bài viết"
              value={newPost.title}
              onChange={(e) =>
                setNewPost({ ...newPost, title: e.target.value })
              }
              className="border w-full p-2 mb-3"
            />

            <input
              type="text"
              placeholder="Hình ảnh (URL)"
              value={newPost.image}
              onChange={(e) =>
                setNewPost({ ...newPost, image: e.target.value })
              }
              className="border w-full p-2 mb-3"
            />

            <textarea
              placeholder="Nội dung"
              value={newPost.content}
              onChange={(e) =>
                setNewPost({ ...newPost, content: e.target.value })
              }
              className="border w-full p-2 mb-3 h-32"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() =>
                  setNewPost({ title: "", image: "", content: "" })
                }
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Làm mới
              </button>
              <button
                onClick={handleAddPost}
                className="px-4 py-2 bg-blue-500 text-white rounded"
              >
                Xuất bản
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal xác nhận chặn */}
      {showBlockModal && selectedPost && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {selectedPost.status
                ? "Bạn có chắc muốn chặn bài viết này?"
                : "Bạn có chắc muốn bỏ chặn bài viết này?"}
            </h2>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowBlockModal(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Hủy
              </button>
              <button
                onClick={handleConfirmBlock}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal cảnh báo lỗi */}
      {error && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white p-6 rounded shadow-lg w-[400px]">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-red-600">Cảnh báo</h2>
              <button onClick={() => setError(null)}>✖</button>
            </div>
            <p className="mb-4">{error}</p>
            <div className="flex justify-end">
              <button
                onClick={() => setError(null)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
