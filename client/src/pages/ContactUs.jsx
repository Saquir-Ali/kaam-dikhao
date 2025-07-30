import React, { useState } from "react";
import { PLATFORM_EMAIL } from "../config/constantConfig";

const ContactUsFooter = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Basic validation
  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Email is invalid";
    }
    if (!formData.message.trim()) errs.message = "Message cannot be empty";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Replace this with your real backend/email integration:
    console.log("Submitting Contact Form:", formData);

    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <footer className="bg-gray-900 text-gray-200 py-10 px-6 sm:px-12 md:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Form Section */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-6">Contact Us</h2>
          {submitted && (
            <div className="mb-4 p-4 bg-green-700 rounded">
              Thanks for reaching out! We will get back to you soon.
            </div>
          )}
          <form onSubmit={onSubmit} noValidate>
            <div className="mb-4">
              <label htmlFor="name" className="block mb-1 font-medium">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className={`w-full px-4 py-2 rounded-md text-gray-900 ${
                  errors.name ? "border-red-500 border-2" : "border border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-pink-400`}
                value={formData.name}
                onChange={onChange}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="text-red-500 mt-1 text-sm">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block mb-1 font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className={`w-full px-4 py-2 rounded-md text-gray-900 ${
                  errors.email ? "border-red-500 border-2" : "border border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-pink-400`}
                value={formData.email}
                onChange={onChange}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-red-500 mt-1 text-sm">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="message" className="block mb-1 font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className={`w-full px-4 py-2 rounded-md text-gray-900 resize-y ${
                  errors.message ? "border-red-500 border-2" : "border border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-pink-400`}
                value={formData.message}
                onChange={onChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <p id="message-error" className="text-red-500 mt-1 text-sm">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-block px-6 py-3 bg-gradient-to-r from-pink-500 to-cyan-400 rounded-full font-semibold text-white shadow-lg hover:from-pink-600 hover:to-cyan-500 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info + Socials */}
        <div>
          <h3 className="text-xl font-semibold mb-6">Get in Touch</h3>
          <p className="mb-4">
            <strong>Email:</strong>{" "}
            <a href={`mailto:${ PLATFORM_EMAIL }`} className="underline hover:text-pink-400">
              {PLATFORM_EMAIL}
            </a>
          </p>

          <div className="flex space-x-4 text-gray-400 text-2xl">
            {/* Replace with your site's social URLs */}
            <a href="https://linkedin.com/yourcompany" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-pink-400 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v5h-4v-5a2 2 0 0 0-4 0v5h-4v-5a6 6 0 0 1 6-6zM6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>
            </a>
            <a href="https://twitter.com/yourcompany" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-pink-400 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24"><path d="M8 19c7 0 11-6 11-11 0-.16 0-.33-.01-.49A7.72 7.72 0 0 0 22 4.56a7.49 7.49 0 0 1-2.17.6A3.87 3.87 0 0 0 21.48 3a7.72 7.72 0 0 1-2.46.95A3.86 3.86 0 0 0 11 6.21a10.94 10.94 0 0 1-7.94-4.02 3.87 3.87 0 0 0 1.2 5.16 3.77 3.77 0 0 1-1.75-.48v.05a3.86 3.86 0 0 0 3.1 3.79c-.55.15-1.15.17-1.72.06a3.87 3.87 0 0 0 3.61 2.69 7.76 7.76 0 0 1-4.78 1.65A7.23 7.23 0 0 1 3 18a10.9 10.9 0 0 0 5.92 1.73"/></svg>
            </a>
            {/* Add more socials if needed */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ContactUsFooter;
