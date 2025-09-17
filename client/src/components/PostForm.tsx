import PostTable from "../components/PostTable";

export default function ManagerPost() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Danh sách bài viết</h1>
      <PostTable />
    </div>
  );
}
