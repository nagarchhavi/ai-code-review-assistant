import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 py-10">
        <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-8">
          <div className="text-center">
            <div className="text-7xl mb-4">👤</div>

            <h1 className="text-3xl font-bold">My Profile</h1>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <p className="text-gray-500">Name</p>
              <h2 className="text-xl font-semibold">{user?.name || "N/A"}</h2>
            </div>

            <div>
              <p className="text-gray-500">Email</p>
              <h2 className="text-xl font-semibold">{user?.email || "N/A"}</h2>
            </div>

            <div>
              <p className="text-gray-500">Status</p>
              <h2 className="text-green-600 font-semibold">Logged In ✅</h2>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full mt-8 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
