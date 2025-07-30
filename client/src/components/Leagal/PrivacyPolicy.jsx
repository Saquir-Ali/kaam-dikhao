import React from 'react';
import { useEffect } from "react";

function ScrollToTopOnMount() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}


const PrivacyPolicy = () => (
  <div>
   <ScrollToTopOnMount />

   <div className="prose max-w-4xl mx-auto bg-white text-black p-6 rounded-xl shadow-lg relative">

    <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 text-center tracking-tight">Privacy Policy</h1>
    <p className="text-lg mb-6 text-center">
      Your privacy is important to us at <span className="font-semibold">NextLayer</span>. This Privacy Policy explains what data we collect and how we use it.
    </p>

    <h2 className="mt-8 mb-2 text-xl font-bold">Information We Collect</h2>
    <ul className="list-disc pl-5 space-y-2">
      <li><b>Personal Information:</b> Name, email, and details you submit to generate your portfolio and enable account access.</li>
      <li><b>Portfolio Content:</b> Content and project information you add (used only for your portfolio hosting).</li>
      <li><b>Usage Data:</b> Anonymized statistics to improve templates and features.</li>
      <li><b>Cookies:</b> Only session cookies, for authentication and login persistence.</li>
    </ul>

    <h2 className="mt-8 mb-2 text-xl font-bold">How We Use Your Data</h2>
    <ul className="list-disc pl-5 space-y-2">
      <li>To provide and maintain your portfolio and account.</li>
      <li>To contact you only for support or important platform updates.</li>
      <li>To analyze usage and improve NextLayer (no personal data is sold or shared).</li>
    </ul>

    <h2 className="mt-8 mb-2 text-xl font-bold">Data Sharing & Security</h2>
    <p className="mb-3">
      <b>We do not share or sell your data</b>. Data is stored for platform operations only. As student developers, we use reasonable—but not enterprise-grade—security.
    </p>

    <h2 className="mt-8 mb-2 text-xl font-bold">Children’s Privacy</h2>
    <p className="mb-3">NextLayer is for users 13+. We do not knowingly collect data from children under 13.</p>

    <h2 className="mt-8 mb-2 text-xl font-bold">Contact Us</h2>
    <p>
      Questions or requests? Email us at <a className="underline text-blue-700" href="mailto:nextlayer.in@gmail.com">nextlayer.in@gmail.com</a>
    </p>

    <p className="text-xs text-gray-400 mt-8 text-center"><em>Last updated: 30 July 2025</em></p>
   </div>
  </div>
);

export default PrivacyPolicy;
