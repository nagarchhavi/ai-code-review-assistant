import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import ReviewCard from "../components/ReviewCard";
import UploadFile from "../components/UploadFile";
import { toast } from "react-toastify";

export default function Dashboard() {
  const [language, setLanguage] = useState("JavaScript");
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReview = async () => {
    if (!code.trim()) {
      toast.warning("Please paste some code.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await API.post(
        "/ai/review",
        { code, language },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setReview(response.data.review);

      toast.success("Code reviewed successfully!");
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto mt-10 px-6">
        <h2 className="text-4xl font-bold mb-8">AI Code Review Assistant</h2>

        <div className="grid grid-cols-2 gap-8">
          {/* Left Side */}

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Paste Your Code</h3>

            <div className="mb-4">
              <label className="block mb-2 font-semibold">
                Programming Language
              </label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full border rounded-lg p-3"
              >
                <option>JavaScript</option>
                <option>C++</option>
                <option>Java</option>
                <option>Python</option>
                <option>C</option>
              </select>
            </div>

            <textarea
              rows="18"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="border w-full rounded-lg p-4"
              placeholder="Paste your code here..."
            />

            <UploadFile setCode={setCode} />

            <button
              onClick={handleReview}
              disabled={loading}
              className="mt-5 w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
              {loading ? "⏳ Reviewing..." : "🚀 Review Code"}
            </button>
          </div>

          {/* Right Side */}

          <div className="bg-white rounded-xl shadow-lg p-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>

                <p className="mt-6 text-xl font-semibold">
                  AI is reviewing your code...
                </p>

                <p className="text-gray-500 mt-2">Please wait a few seconds.</p>
              </div>
            ) : (
              <ReviewCard review={review} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
