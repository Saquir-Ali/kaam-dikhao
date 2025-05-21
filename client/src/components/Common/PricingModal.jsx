import React from "react";

export function PricingModal({ template, onClose, onSelectPlan }) {
  const basePrice = template.price;

  const plans = [
    { duration: 1, label: "1 Month", price: basePrice },
    { duration: 3, label: "3 Months", price: Number((basePrice * 3 * 0.95).toFixed(2)), discount: "5%" },
    { duration: 6, label: "6 Months", price: Number((basePrice * 6 * 0.90).toFixed(2)), discount: "10%" }
  ];


  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-md shadow-md w-96">
        <h2 className="text-lg font-bold mb-4">Choose a Plan</h2>
        <div className="space-y-3">
          {plans.map((plan) => (
            <div
              key={plan.duration}
              className="p-4 border rounded cursor-pointer hover:bg-blue-50 transition"
              onClick={() => onSelectPlan(plan)}
            >
              <div className="flex justify-between items-center">
                <span>{plan.label}</span>
                <span className="font-semibold text-right">₹{plan.price}</span>
              </div>
              {plan.discount && (
                <p className="text-sm text-green-600 mt-1">Save {plan.discount}</p>
              )}
            </div>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-4 w-full text-center text-red-500 hover:underline"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
