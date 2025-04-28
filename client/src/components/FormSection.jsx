import { useDispatch, useSelector } from "react-redux";
import { submitForm } from "../Actions/formsActions";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../Actions/userAction";
import { createRazorpayOrder, verifyRazorpayPayment } from "../Actions/paymentActions";
export default function FormSection({ formData, onChange }) {
  const dispatch = useDispatch();
  const [generatedUri, setGeneratedUri] = useState("This is URI");

  const { data: templateData } = useSelector((state) => state.template);
  const paymentState = useSelector((state) => state.payment);
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };
  
  const handleBuy = async () => {
    console.log("Working");
    
    // Check if Razorpay script is loaded
    const isScriptLoaded = await loadRazorpayScript();
    if (!isScriptLoaded) {
      toast.error("Failed to load Razorpay");
      return;
    }
  
    console.log("Script is loaded");
  
    // Create Razorpay order
    const result = await dispatch(
      createRazorpayOrder({
        amount: templateData.price * 100, // Amount in paise
        templateId: templateData.templateId,
      })
    );
    
    console.log("Order is created", result);
  
    if (createRazorpayOrder.fulfilled.match(result)) {
      const orderId = result.payload.id; // Razorpay Order ID
  
      const rzp = new window.Razorpay({
        key: "rzp_test_9oG4cWnIVJXs7x", // Replace with your real key
        amount: templateData.price * 100, // Amount in paise
        currency: "INR",
        name: "Your App",
        description: `Template: ${templateData.name}`,
        order_id: orderId, // Pass order ID here
        handler: async function (response) {
          console.log(response);
  
          // Dispatch to verify payment
          const verifyResult = await dispatch(
            verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              templateId: templateData.templateId,
            })
          );
          
          if (verifyRazorpayPayment.fulfilled.match(verifyResult)) {
            toast.success("Payment Successful! You can now generate your URI.");
            dispatch(getCurrentUser()); // Refresh user purchase info
          } else {
            // If payment verification fails, show the error from the backend
            const errorMessage = verifyResult.payload?.message || "Payment verification failed.";
            toast.error(errorMessage);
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
    } else {
      // If the create order action fails, show the backend error message
      const errorMessage = result.payload?.message || "Failed to initiate payment.";
      toast.error(errorMessage);
    }
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (templateData?.templateId) {
      const resultAction = await dispatch(submitForm({ templateId: templateData.templateId, formData }));
      if (submitForm.rejected.match(resultAction)) {
        const errorMsg = resultAction.payload?.message;
        toast.error(errorMsg);
      } else {
        const successMsg = resultAction.payload?.message;
        toast.success(successMsg);
      }
    }
  };

  useEffect(() => {
    dispatch(getCurrentUser());
  }, []);

  const user = useSelector((state) => state.user.user);
  const isPurchased = user?.purchasedTemplates?.includes(templateData?.templateId);

  const fields = templateData?.fields || [];
  const renderField = (field, index) => {
    const baseInputStyles =
      "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
    const handleInputChange = (e) => {
      const { name, value, files, type } = e.target;

      if (type === "file") {
        const selected = field.type === "imageList" ? Array.from(files) : files[0];
        onChange(name, selected);
      } else {
        onChange(name, value);
      }
    };

    switch (field.type) {
      case "text":
      case "url":
        return (
          <input
            key={index}
            type={field.type}
            name={field.name}
            required={field.required}
            placeholder={field.label}
            value={formData[field.name] || ""}
            onChange={handleInputChange}
            className={baseInputStyles}
          />
        );
      case "textarea":
        return (
          <textarea
            key={index}
            name={field.name}
            placeholder={field.label}
            rows="4"
            value={formData[field.name] || ""}
            onChange={handleInputChange}
            className={baseInputStyles}
          />
        );
      case "image":
      case "imageList":
        return (
          <input
            key={index}
            type="file"
            accept="image/*"
            name={field.name}
            multiple={field.type === "imageList"}
            onChange={handleInputChange}
            className="mt-1 w-full text-sm"
          />
        );
      default:
        return null;
    }
  };

  if (!templateData || !templateData.fields) {
    return <div className="w-[30%] p-6 bg-white border-r">Loading form...</div>;
  }

  return (
    <div className="w-[30%] p-6 bg-white shadow-md border-r border-gray-200 h-full overflow-y-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Edit Portfolio</h2>
      <form onSubmit={isPurchased ? handleSubmit : (e) => { e.preventDefault(); handleBuy(); }} className="space-y-5">
        {fields.map((field, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {renderField(field, index)}
          </div>
        ))}
        <button
          type="submit"
          onClick={isPurchased ? handleSubmit : handleBuy}
          className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
        >
          {isPurchased ? "Generate URI" : ` ₹ ${templateData?.price} - Buy`}
        </button>
      </form>
      {generatedUri && (
        <div className="mt-6 p-4 border border-green-300 rounded-md bg-green-50">
          <p className="text-sm text-green-800 font-medium mb-1">Your Portfolio Link:</p>
          <a
            href={generatedUri}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline break-words"
          >
            {generatedUri}
          </a>
        </div>
      )}
    </div>
  );
}
