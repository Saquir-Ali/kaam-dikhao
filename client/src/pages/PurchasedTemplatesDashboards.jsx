import { checkLogin } from "../../features/authentication/authActions";
import { getUserSubmissions } from "../../features/submission/submissionActions";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const PurchasedTemplatesDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Safely access user (depending on your reducer structure)
  const user = useSelector((state) => state.auth.user);
  const { userSubmissions } = useSelector((state) => state.submission);
  console.log("User", user)

  // Fetch data on load
  useEffect(() => {
    console.log("Dispatching checkLogin...");
    dispatch(checkLogin())
      .then((res) => console.log("checkLogin result:", res))
      .catch((err) => console.error("checkLogin error:", err));

    console.log("Dispatching getUserSubmissions...");
    dispatch(getUserSubmissions())
      .then((res) => console.log("getUserSubmissions result:", res))
      .catch((err) => console.error("getUserSubmissions error:", err));
  }, [dispatch]);
  // Guard
  if (!user || !user.purchasedTemplates) {
    console.log("User or purchasedTemplates not loaded yet.");
    return <p className="text-white">Loading...</p>;
  }

  if (!user.purchasedTemplates.length) {
    return <p className="text-white text-center">You haven't purchased any templates yet.</p>;
  }

  // Match submission by templateId
  const getSubmissionByTemplateId = (templateId) =>
    userSubmissions.find((s) => String(s.templateId) === String(templateId));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {user.purchasedTemplates.map((templateId) => {
        const submission = getSubmissionByTemplateId(templateId);
        console.log(`Rendering card for template ${templateId}`, submission);

        return (
          <div
            key={templateId}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-md hover:shadow-cyan-500/20 transition duration-300 p-6 text-white"
          >
            <h3 className="text-lg font-semibold mb-3">Template ID: {templateId}</h3>

            {submission ? (
              <>
                <p className="text-sm text-gray-300 mb-1">
                  <strong>Submitted:</strong> {new Date(submission.submissionDate).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-300 mb-1">
                  <strong>Custom URI:</strong> {submission.customURI}
                </p>
                <p className="text-sm text-gray-300 mb-3">
                  <strong>Subscription Ends:</strong> {new Date(submission.subscriptionEnd).toLocaleDateString()}
                </p>

                <div className="text-xs bg-gray-900/30 p-3 rounded-md overflow-x-auto mb-4 max-h-40">
                  <pre>{JSON.stringify(submission.fieldValues, null, 2)}</pre>
                </div>

                <button
                  onClick={() => navigate(`/template/${templateId}/edit`)}
                  className="w-full py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-yellow-500/30 transform hover:-translate-y-0.5 transition-all"
                >
                  Update Submission
                </button>
              </>
            ) : (
              <>
                <p className="text-sm text-gray-400 mb-4">No submission yet for this template.</p>
                <button
                  onClick={() => navigate(`/template/${templateId}/submit`)}
                  className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transform hover:-translate-y-0.5 transition-all"
                >
                  Submit Now
                </button>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default PurchasedTemplatesDashboard;