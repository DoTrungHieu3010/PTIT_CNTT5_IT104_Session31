import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ManagerPost from "./pages/ManagerPost";

export default function App() {
  return (
    <div>
      <nav className="p-4 bg-gray-200 flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/list-post">Danh sách bài viết</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list-post" element={<ManagerPost />} />
      </Routes>
    </div>
  );
}
