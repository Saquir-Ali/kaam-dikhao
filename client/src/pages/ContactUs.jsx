import { sendContactMessage } from "../../features/contact/contactActions";
import { clearContactStatus } from "../../features/contact/contactSlice";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PLATFORM_EMAIL } from "../config/constantConfig";


export default function ContactUs() {
  const dispatch = useDispatch();
  const { status, message, error } = useSelector((state) => state.contact);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    return () => {
      dispatch(clearContactStatus());
    };
  }, [dispatch]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(sendContactMessage(formData));
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-black font-sans">
      <div className="max-w-xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p className="mb-6">
          Got a question? Drop us a message and we’ll get back to you.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 border border-black"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 border border-black"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full p-3 border border-black h-32"
          ></textarea>
          <button
            type="submit"
            className="bg-black text-white px-6 py-2 font-semibold hover:opacity-90"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Sending..." : "Send Message"}
          </button>

          {status === "succeeded" && (
            <p className="text-green-600">{message}</p>
          )}
          {status === "failed" && <p className="text-red-600">{error}</p>}
        </form>

        <div className="mt-10 text-sm">
          <p>
            📧 Email: <strong>{PLATFORM_EMAIL}</strong>
          </p>
          {/* <p>
            📞 Phone: <strong>+91 98765 43210</strong>
          </p> */}
        </div>
      </div>

      <footer className="border-t border-black p-4 text-center text-xs">
        <p>© {new Date().getFullYear()} NextLayer.com. All rights reserved.</p>
        <p>
          Disclaimer: This website is for informational purposes only. By
          contacting us, you agree to our terms and privacy policy.
        </p>
        <p className="mt-1 font-medium">
          Build your portfolio with NextLayer in just a few minutes.
        </p>
      </footer>
    </div>
  );
}
