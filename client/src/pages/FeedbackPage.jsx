import { submitFeedback } from "../../features/feedback/feedbackActions";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const FeedbackPage = () => {
  const [rating, setRating] = useState(5);
  const [isSatisfied, setIsSatisfied] = useState(true);
  const [comment, setComment] = useState("");

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.feedback);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const resultAction = await dispatch(
      submitFeedback({ rating, isSatisfied, comment })
    );

    if (submitFeedback.fulfilled.match(resultAction)) {
      toast.success("Feedback submitted successfully!");
      setTimeout(() => navigate("/"), 1000); // Redirect after a short delay
    } else {
      toast.error(resultAction.payload || "❌ Failed to submit feedback.");
    }
  };

  const handleClose = () => {
    navigate("/"); // Redirect to home
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="relative bg-gray-800 text-white p-6 rounded-md shadow-md w-full max-w-md space-y-4"
      >
        {/* Cross Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-2 right-2 text-white text-2xl font-bold hover:text-red-400"
          aria-label="Close feedback form"
        >
          &times;
        </button>

        <h2 className="text-xl font-bold text-center">We Value Your Feedback</h2>

        <label htmlFor="rating">Rating (1 to 5):</label>
        <input
          id="rating"
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full p-2 mt-1 bg-gray-700 border border-cyan-300 rounded"
          required
        />

        <label htmlFor="satisfaction" className="block">
          Are you satisfied?
        </label>
        <select
          id="satisfaction"
          value={isSatisfied}
          onChange={(e) => setIsSatisfied(e.target.value === "true")}
          className="w-full p-2 mt-1 bg-gray-700 border border-cyan-300 rounded"
        >
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>

        <label htmlFor="comment" className="block">
          Comments (optional):
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full p-2 mt-1 bg-gray-700 border border-cyan-300 rounded"
          maxLength="1000"
        />

        <button
          type="submit"
          className="bg-cyan-600 hover:bg-cyan-700 transition-colors w-full py-2 rounded font-semibold"
          disabled={loading}
          aria-busy={loading}
          aria-disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
};

export default FeedbackPage;
