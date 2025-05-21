import { renewExpiredSubmission } from "../../../features/submission/submissionActions";
import { useRazorpayPayment } from "../../../hooks/useRazorpayPayment";
import React from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const ExpiredTemplates = ({ expiredSubmissions, loading, error, user, userPurchased ,onRenewSuccess }) => {

  const { handleBuy } = useRazorpayPayment();
  const dispatch = useDispatch();
  if (loading) {
    return <p className="text-white">Loading expired submissions...</p>;
  }

  if (error) {
    return <p className="text-red-500">Error: {error}</p>;
  }

  if (!expiredSubmissions || expiredSubmissions.length === 0) {
    return <p className="text-gray-400">No expired submissions found.</p>;
  }

  const handleRenew = async (expiredSubmission) => {
    try {
      const { template, _id: submissionId } = expiredSubmission;
      const isPurchased = userPurchased?.includes(template?.templateId);
      let result = { success: true }; // default for already purchased
      if (!isPurchased) {
        result = await handleBuy(template, user);
        if (!result?.success) {
          toast.error(`Payment failed: ${result?.message || "No result object."}`);
          return; // Prevents further execution
        }
      }
      const renewalResult = await dispatch(renewExpiredSubmission(submissionId));
      toast.success(renewalResult);
      console.log(renewalResult); 
      if (onRenewSuccess) {
        onRenewSuccess();
      }
    } catch (err) {
      toast.error(`Error during renewal: ${err.message || err}`);
    }
  };
  return (
    <div>
      <h2 className="text-xl text-red-300 mb-4">Expired Submissions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {expiredSubmissions.map((sub) => {
          const {
            _id,
            template,
            subscriptionEnd,
            submissionDate,
          } = sub;

          return (
            <div
              key={_id}
              className="bg-red-900/10 border border-red-400/20 rounded-xl p-5 text-white shadow-md"
            >
              {/* Template Preview Image */}
              {template?.previewUrl?.secure_url && (
                <img
                  src={template.previewUrl.secure_url}
                  alt={template.name}
                  className="w-full h-40 object-cover rounded mb-4"
                />
              )}

              {/* Template Name */}
              <h3 className="text-lg font-semibold mb-2">
                {template?.name || "Unnamed Template"}
              </h3>

              {/* Dates and Price */}
              <div className="text-sm text-gray-300 mb-4">
                <p>
                  <strong>Start:</strong>{" "}
                  {new Date(submissionDate).toLocaleDateString()}
                </p>
                <p>
                  <strong>Expired on:</strong>{" "}
                  {new Date(subscriptionEnd).toLocaleDateString()}
                </p>
                <p>
                  <strong>Price:</strong> ₹{template?.price || "N/A"}
                </p>
              </div>

              {/* Renew Button */}
              <button
                onClick={() => handleRenew(sub)}
                className="w-full py-2 bg-gradient-to-r from-green-400 to-green-600 text-black font-semibold rounded-lg"
              >
                Renew
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExpiredTemplates;
