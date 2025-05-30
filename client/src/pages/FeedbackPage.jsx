import { submitFeedback } from "../../features/feedback/feedbackActions";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const FeedbackPage = () => {
  const [rating, setRating] = useState(5);
  const [isSatisfied, setIsSatisfied] = useState(true);
  const [comment, setComment] = useState("");

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.feedback);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const resultAction = await dispatch(
      submitFeedback({ rating, isSatisfied, comment })
    );

    if (submitFeedback.fulfilled.match(resultAction)) {
      toast.success("Feedback submitted successfully!");
      setComment("");
    } else {
      toast.error(resultAction.payload || "❌ Failed to submit feedback.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 text-white p-6 rounded-md shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-bold text-center">We Value Your Feedback</h2>

        <label>
          Rating (1 to 5):
          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full p-2 mt-1 bg-gray-700 border border-cyan-300 rounded"
            required
          />
        </label>

        <label className="block">
          Are you satisfied?
          <select
            value={isSatisfied}
            onChange={(e) => setIsSatisfied(e.target.value === "true")}
            className="w-full p-2 mt-1 bg-gray-700 border border-cyan-300 rounded"
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </label>

        <label className="block">
          Comments (optional):
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full p-2 mt-1 bg-gray-700 border border-cyan-300 rounded"
            maxLength="1000"
          />
        </label>

        <button
          type="submit"
          className="bg-cyan-600 hover:bg-cyan-700 transition-colors w-full py-2 rounded font-semibold"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
};

export default FeedbackPage;
