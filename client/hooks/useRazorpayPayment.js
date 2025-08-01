import { createRazorpayOrder, verifyRazorpayPayment } from "../features/payment/paymentActions";
import { getCurrentUser } from "../features/user/userAction";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export const useRazorpayPayment = () => {
  const dispatch = useDispatch();

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleBuy = async (templateData, user, selectedPlanDuration = 1) => { 
    if (!templateData || typeof templateData.price !== "number") {
      toast.error("Invalid template data.");
      return { success: false, message: "Invalid template data." };
    }

    if (!user) {
      toast.error("User not logged in.");
      return { success: false, message: "User not available." };
    }


    // ✅ Short-circuit for free templates
    if (templateData.price === 0) {
      // Simulate direct purchase without payment
      const result = await dispatch(
        verifyRazorpayPayment({
          templateId: templateData.templateId,
          planDuration: selectedPlanDuration,
          free: true // Custom flag to indicate zero price
        })
      );

      if (verifyRazorpayPayment.fulfilled.match(result)) {
        toast.success("Template added for free.");
        dispatch(getCurrentUser());
        return { success: true, message: "Free template added successfully." };
      } else {
        toast.error("Failed to add free template.");
        return { success: false, message: "Failed to mark as purchased." };
      }
    }

    const isScriptLoaded = await loadRazorpayScript();
    if (!isScriptLoaded) {
      toast.error("Failed to load Razorpay script.");
      return { success: false, message: "Failed to load Razorpay script." };
    }

    const result = await dispatch(
      createRazorpayOrder({
        amount: templateData.price,
        templateId: templateData.templateId,
        planDuration: selectedPlanDuration, // ✅ optional: backend might not need this here
      })
    );

    if (createRazorpayOrder.fulfilled.match(result)) {
      const orderId = result.payload.id;

      return new Promise((resolve) => {
        const rzp = new window.Razorpay({
          key: process.env.REACT_APP_RAZORPAY_KEY_ID,
          amount: templateData.price * 100,
          currency: "INR",
          name: "Your App",
          description: `Template: ${templateData.name}`,
          order_id: orderId,
          handler: async function (response) {
            const verifyResult = await dispatch(
              verifyRazorpayPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                templateId: templateData.templateId,
                planDuration: selectedPlanDuration, // ✅ REQUIRED here!
              })
            );

            if (verifyRazorpayPayment.fulfilled.match(verifyResult)) {
              toast.success("Payment Successful!.");
              dispatch(getCurrentUser());
              resolve({ success: true, message: "Payment successful!" });
            } else {
              toast.error("Payment verification failed.");
              resolve({ success: false, message: "Payment verification failed." });
            }
          },
          prefill: {
            name: user?.name,
            email: user?.email,
            contact: user?.contact || "9999999999",
          },
          theme: { color: "#3399cc" },
        });

        rzp.open();
      });
    } else {
      toast.error(result.payload?.message || "Failed to initiate payment.");
      return { success: false, message: result.payload?.message || "Order creation failed" };
    }
  };
  return { handleBuy };
};
