import React from "react";
import { useNavigate } from "react-router-dom";

const ActiveTemplates = ({ user, userSubmissions }) => {
  const navigate = useNavigate();

  const getSubmissionByTemplateId = (templateId) =>
    userSubmissions.find((s) => String(s.templateId) === String(templateId));

  return (
    <div>
      <h2 className="text-xl text-white mb-4">Active Submissions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {user.purchasedTemplates.map((templateId) => {
          const submission = getSubmissionByTemplateId(templateId);
          const template = submission?.template;
          return (
            <div
              key={templateId}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-md p-6 text-white"
            >
              {/* Template Preview */}
              {template?.previewUrl?.secure_url && (
                <img
                  src={template.previewUrl.secure_url}
                  alt={template.name}
                  className="w-full h-40 object-cover rounded mb-4"
                />
              )}

              {/* Template Name */}
              <h3 className="text-lg font-semibold mb-2">
                {template?.name || `Template ID: ${templateId}`}
              </h3>

              {/* Submission Info */}
              {submission ? (
                <>
                  <p className="text-sm text-gray-300 mb-1">
                    <strong>Submitted:</strong>{" "}
                    {new Date(submission.submissionDate).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-300 mb-1">
                    <strong>Custom URI:</strong> {submission.customURI}
                  </p>
                  <p className="text-sm text-gray-300 mb-4">
                    <strong>Subscription Ends:</strong>{" "}
                    {new Date(submission.subscriptionEnd).toLocaleDateString()}
                  </p>
                  <button
                    onClick={() => navigate(`/create?template=${templateId}`)}
                    className="w-full py-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold rounded-lg"
                  >
                    Update Submission
                  </button>
                </>
              ) : (
                <>
                  <p className="text-sm text-gray-400 mb-4">
                    No submission yet for this template.
                  </p>
                  <button
                    onClick={() => navigate(`/create?template=${templateId}`)}
                    className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg"
                  >
                    Submit Now
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActiveTemplates;
