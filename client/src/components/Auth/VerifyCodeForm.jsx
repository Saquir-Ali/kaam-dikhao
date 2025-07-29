import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { verifyEmailCode } from "../../../features/authentication/authActions";
import { toast } from "react-toastify";
import LoadingSpinner from "../Common/LoadingSpinner";
import { useNavigate } from "react-router-dom";

const VerifyCodeForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { verificationEmail } = useSelector((state) => state.auth);

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await dispatch(verifyEmailCode({ email: verificationEmail, code }));
      if (verifyEmailCode.rejected.match(result)) {
        throw new Error(result.payload);
      }

      // ✅ User verified and logged in — go to homepage
      toast.success("Email verified and signup successful!");
      navigate("/"); // or your dashboard route

    } catch (err) {
      toast.error(err.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Enter 6-digit code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full p-3 rounded bg-gray-100"
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        {loading ? <LoadingSpinner /> : "Verify Code"}
      </button>
    </form>
  );
};

export default VerifyCodeForm;
