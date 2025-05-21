import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useRazorpayPayment } from "../../../hooks/useRazorpayPayment";
import { renewExpiredSubmission } from "../../../features/submission/submissionActions";
import { PricingModal } from "../Common/PricingModal";

const ExpiredTemplates = ({ expiredSubmissions, loading, error, user, userPurchased, onRenewSuccess }) => {
  const dispatch = useDispatch();
  const { handleBuy } = useRazorpayPayment();

  const [showPricing, setShowPricing] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  const openPricingModal = (submission) => {
    setSelectedSubmission(submission);
    setShowPricing(true);
  };

  const closePricingModal = () => {
    setShowPricing(false);
    setSelectedSubmission(null);
  };

  const handlePlanSelect = async (plan) => {
    const { template, _id: submissionId } = selectedSubmission;
    try {
      const isPurchased = userPurchased?.includes(template?.templateId);
      let result = { success: true };

      // 🛒 Payment if not already purchased
      if (!isPurchased) {
        result = await handleBuy({ ...template, price: plan.price }, user);
        if (!result?.success) {
          toast.error(`Payment failed: ${result?.message || "No result object."}`);
          return;
        }
      }

      // 🔁 Renew expired submission
      const renewalResult = await dispatch(
        renewExpiredSubmission({ expiredSubmissionId: submissionId, months: plan.duration })
      );
      console.log(renewalResult)

      toast.success("Renewal successful!");
      if (onRenewSuccess) onRenewSuccess();
    } catch (err) {
      toast.error(`Renewal error: ${err.message || err}`);
    } finally {
      closePricingModal();
    }
  };

  if (loading) return <p className="text-white">Loading expired submissions...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (!expiredSubmissions?.length) return <p className="text-gray-400">No expired submissions found.</p>;

  return (
    <div>
      <h2 className="text-xl text-red-300 mb-4">Expired Submissions</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {expiredSubmissions.map((sub) => {
          const { _id, template, subscriptionEnd, submissionDate } = sub;

          return (
            <div
              key={_id}
              className="bg-red-900/10 border border-red-400/20 rounded-xl p-5 text-white shadow-md"
            >
              {template?.previewUrl?.secure_url && (
                <img
                  src={template.previewUrl.secure_url}
                  alt={template.name}
                  className="w-full h-40 object-cover rounded mb-4"
                />
              )}

              <h3 className="text-lg font-semibold mb-2">
                {template?.name || "Unnamed Template"}
              </h3>

              <div className="text-sm text-gray-300 mb-4">
                <p><strong>Start:</strong> {new Date(submissionDate).toLocaleDateString()}</p>
                <p><strong>Expired on:</strong> {new Date(subscriptionEnd).toLocaleDateString()}</p>
                <p><strong>Price:</strong> ₹{template?.price || "N/A"}/month</p>
              </div>

              <button
                onClick={() => openPricingModal(sub)}
                className="w-full py-2 bg-gradient-to-r from-green-400 to-green-600 text-black font-semibold rounded-lg"
              >
                Renew
              </button>
            </div>
          );
        })}
      </div>

      {/* 💸 Pricing modal for renew */}
      {showPricing && selectedSubmission && (
        <PricingModal
          template={selectedSubmission.template}
          onClose={closePricingModal}
          onSelectPlan={handlePlanSelect}
        />
      )}
    </div>
  );
};

export default ExpiredTemplates;

