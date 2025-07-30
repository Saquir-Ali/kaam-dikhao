import React from 'react';

const RefundPolicy = ({ onClose }) => (
  <div className="prose max-w-4xl mx-auto bg-white text-black p-6 rounded-xl shadow-lg relative">

    <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 text-center tracking-tight">Refund Policy</h1>
    <p className="text-lg mb-6 text-center">
      Due to the low-cost and digital delivery of NextLayer, <span className="font-semibold">all purchases are non-refundable</span>.
    </p>
    <ul className="list-disc pl-5 space-y-2">
      <li>Premium templates or plans are delivered instantly and cannot be returned.</li>
      <li>Our services are built and maintained by students. No guaranteed uptime or professional SLAs.</li>
      <li>Platform discontinuation, data loss, or downtime does not warrant a refund.</li>
    </ul>

    <h2 className="mt-8 mb-2 text-xl font-bold">Service Issues</h2>
    <p className="mb-3">
      If you have issues or need help, contact us and we’ll do our best to assist.
      <br />
      <b>Email:</b> <a className="underline text-blue-700" href="mailto:nextlayer.in@gmail.com">nextlayer.in@gmail.com</a>
    </p>

    <p className="mt-6 italic">By purchasing or using our services, you agree to this Refund Policy. Please consider carefully before making any payment.</p>
    <p className="text-xs text-gray-400 mt-8 text-center"><em>Last updated: 30 July 2025</em></p>
  </div>
);

export default RefundPolicy;
