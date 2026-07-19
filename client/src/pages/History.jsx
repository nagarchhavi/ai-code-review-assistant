import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";
import { jsPDF } from "jspdf";

export default function History() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/reviews", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReviews(res.data.reviews);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch reviews");
    }
  };

  const deleteReview = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5000/api/reviews/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReviews(reviews.filter((item) => item._id !== id));

      toast.success("Review deleted successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete review");
    }
  };

  const copyReview = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Review copied successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to copy review!");
    }
  };

  const downloadPDF = (item) => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("AI Code Review Report", 20, 20);

    doc.setFontSize(14);
    doc.text(`Language: ${item.language}`, 20, 35);

    doc.setFontSize(12);

    doc.text("Source Code:", 20, 50);

    const codeLines = doc.splitTextToSize(item.code, 170);
    doc.text(codeLines, 20, 60);

    let reviewStartY = 60 + codeLines.length * 7 + 10;

    doc.text("AI Review:", 20, reviewStartY);

    const reviewLines = doc.splitTextToSize(item.review, 170);
    doc.text(reviewLines, 20, reviewStartY + 10);

    doc.save(`AI_Review_${item.language}.pdf`);

    toast.success("PDF downloaded successfully!");
  };

  const filteredReviews = reviews.filter((item) => {
    return (
      item.language.toLowerCase().includes(search.toLowerCase()) ||
      item.code.toLowerCase().includes(search.toLowerCase()) ||
      item.review.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10 px-6">
        <h1 className="text-4xl font-bold text-center mb-8">Review History</h1>

        <div className="mb-8">
          <input
            type="text"
            placeholder="🔍 Search by language, code or AI review..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {filteredReviews.length === 0 ? (
          <div className="text-center text-gray-500 text-xl mt-20">
            No reviews found.
          </div>
        ) : (
          filteredReviews.map((item) => (
            <div
              key={item._id}
              className="bg-white shadow-lg rounded-xl p-6 mb-8 border"
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-2xl font-bold text-blue-600">
                  {item.language}
                </h2>

                <span className="text-sm text-gray-500">
                  {new Date(item.createdAt).toLocaleString()}
                </span>
              </div>

              <h3 className="font-semibold text-lg mb-2">Source Code</h3>

              <pre className="bg-gray-100 rounded-lg p-4 overflow-x-auto mb-5">
                {item.code}
              </pre>

              <h3 className="font-semibold text-lg mb-2">AI Review</h3>

              <pre className="bg-green-50 rounded-lg p-4 whitespace-pre-wrap">
                {item.review}
              </pre>

              <div className="mt-5 flex gap-4 flex-wrap">
                <button
                  onClick={() => copyReview(item.review)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                  📋 Copy Review
                </button>

                <button
                  onClick={() => downloadPDF(item)}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                >
                  📄 Download PDF
                </button>

                <button
                  onClick={() => deleteReview(item._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
                >
                  🗑 Delete Review
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
