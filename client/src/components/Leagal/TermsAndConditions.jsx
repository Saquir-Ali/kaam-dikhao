import React from "react";
import { useEffect } from "react";

function ScrollToTopOnMount() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}

const TermsAndCondition = (props) => (
  <div>
    <ScrollToTopOnMount />
  
  <div className="prose max-w-4xl mx-auto bg-white text-black p-6 rounded-xl shadow-lg relative">

    <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 text-center tracking-tight">Terms and Conditions</h1>
    <p className="text-lg mb-6 text-center">
      Please read these terms carefully before using <span className="font-semibold">NextLayer</span>. By accessing the platform, you agree to all conditions below.
    </p>

    <h2 className="mt-8 mb-2 text-xl font-bold">1. Platform Ownership & Operation</h2>
    <ul className="list-disc pl-5 space-y-2">
      <li>NextLayer is managed by students for educational and showcase purposes. It is <span className="font-semibold">not</span> a professional product.</li>
      <li>Features, uptime, and storage are offered “as is” and “best effort.”</li>
    </ul>

    <h2 className="mt-8 mb-2 text-xl font-bold">2. Acceptable Use</h2>
    <ul className="list-disc pl-5 space-y-2">
      <li>You are solely responsible for your content. Do not post illegal, offensive, or infringing material.</li>
      <li>We may remove content or suspend portfolios for abuse or legal violations.</li>
    </ul>

    <h2 className="mt-8 mb-2 text-xl font-bold">3. No Guarantees</h2>
    <ul className="list-disc pl-5 space-y-2">
      <li>No guarantee of uptime, bug-free operation, or permanent data storage.</li>
      <li>No refunds or compensation for platform shutdown or data loss.</li>
    </ul>

    <h2 className="mt-8 mb-2 text-xl font-bold">4. Limitation of Liability</h2>
    <ul className="list-disc pl-5 space-y-2">
      <li>You use NextLayer at your own risk. The platform comes with no warranties.</li>
      <li>Student maintainers are not liable for portfolio loss, downtime, or data issues.</li>
    </ul>

    <h2 className="mt-8 mb-2 text-xl font-bold">5. Modifications</h2>
    <p className="mb-3">
      Terms may be updated at any time. Continuing to use NextLayer means you accept all updated terms.
    </p>

    <h2 className="mt-8 mb-2 text-xl font-bold">Contact</h2>
    <p>
      Questions? Email us at <a className="underline text-blue-700" href="mailto:nextlayer.in@gmail.com">nextlayer.in@gmail.com</a>
    </p>
    <p className="text-xs text-gray-400 mt-8 text-center"><em>Last updated: 30 July 2025</em></p>
  </div>
  </div>
);

export default TermsAndCondition;
