import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-cyan-400">🤖 AI Code Review</h1>

        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-cyan-400">
            Dashboard
          </Link>

          <Link to="/history" className="hover:text-cyan-400">
            History
          </Link>

          <Link to="/profile" className="hover:text-cyan-400">
            Profile
          </Link>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
