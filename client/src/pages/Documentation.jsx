import React from "react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

function ScrollToTopOnMount() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}

const Documentation = () => (
    <div>
    <ScrollToTopOnMount />
  <div className="prose max-w-3xl mx-auto bg-white text-black p-8 md:p-12 my-10 rounded-2xl shadow-xl">
    <h1 className="text-center text-3xl sm:text-4xl font-extrabold mb-6 tracking-tight">NextLayer Documentation & Help Center</h1>
    <p className="text-center text-lg mb-8">
      Welcome to NextLayer—your one-stop solution for building and publishing a beautiful, professional portfolio in minutes. No coding required!
    </p>
    <hr className="mb-8"/>

    <h2 className="font-bold text-2xl mb-4">Getting Started</h2>
    <ol className="list-decimal pl-6 space-y-2 mb-6">
      <li>
        <b>Sign up</b> for a free account.
      </li>
      <li>
        <b>Choose your favorite template</b> from our growing collection, including <b>Blue Sheds</b> (free) or creative paid templates (eg. Deep Space Developer, Galactic Skill Matrix).
      </li>
      <li>
        <b>Customize your content:</b> Add your information, skills, projects, social links, and adjust the style instantly in our real-time editor.
      </li>
      <li>
        <b>Preview</b> your site as you build—and <b>publish with one click</b> to get your unique portfolio link.
      </li>
    </ol>

    <h2 className="font-bold text-2xl mb-4">Features & Benefits</h2>
    <ul className="list-disc pl-6 space-y-2 mb-6">
      <li>📱 <b>Mobile-Perfect:</b> Every portfolio is optimized for all devices, no extra work needed.</li>
      <li>🎨 <b>Multiple Templates:</b> Choose from professional, creative, or technical styles—free and premium options available.</li>
      <li>⚡ <b>Instant Setup:</b> Launch your portfolio within minutes with an intuitive, friendly editor.</li>
      <li>🔎 <b>Live Preview:</b> Watch your changes update in real time before publishing.</li>
      <li>🚀 <b>Fast Loading:</b> Your portfolio loads almost instantly—great for recruiters and clients.</li>
      <li>🛡️ <b>Secure by Default:</b> Your information is private and secure. Read more in our <Link to="/legal/privacy-policy">Privacy Policy</Link>.</li>
    </ul>

    <h2 className="font-bold text-2xl mb-4">Template Gallery</h2>
    <div className="mb-6">
      <ul className="list-none pl-0 space-y-1">
        <li><b>Blue Sheds</b> — Simple, professional, with multiple skill and experience sections (Free)</li>
        <li><b>Deep Space Developer</b> — Bold dark blue, ideal for developers, ₹80/3mo</li>
        <li><b>Galactic Skill Matrix</b> — Futuristic dark theme with glowing effects, ₹100/3mo</li>
        <li><b>Aurora Design Vault</b> — Minimalist, creative gradient background, ₹19/3mo</li>
        <li><b>Neon Horizon Portfolio</b> — Sleek, futuristic neon line style, ₹19/3mo</li>
        <li><b>Playful Tech Intro</b> — Friendly cartoon avatar layout for SDEs, ₹19/3mo</li>
      </ul>
      <p className="mt-2"><Link to="/templates" className="underline text-blue-700">Browse all templates &rarr;</Link></p>
    </div>

    <h2 className="font-bold text-2xl mb-4">Frequently Asked Questions</h2>
    <ul className="list-disc pl-6 mb-6 space-y-2">
      <li>
        <b>How do I start building?</b><br />
        Sign up, pick a template, add your information in the editor, and click “Publish.” Your live portfolio link is ready to share in minutes!
      </li>
      <li>
        <b>Are all templates free?</b><br />
        Blue Sheds is always free. Premium templates are available for a small fee with a 3-month plan.
      </li>
      <li>
        <b>Is my portfolio mobile-friendly?</b><br />
        Yes—portfolios are fully responsive and look great on any device.
      </li>
      <li>
        <b>What happens if my template plan expires?</b><br />
        You’ll be prompted to renew to keep your premium template active. Your data remains safe.
      </li>
      <li>
        <b>How do I share my portfolio?</b><br />
        Copy and share the unique NextLayer link shown after publishing (or from your dashboard at any time).
      </li>
      <li>
        <b>Who can I contact for support?</b><br />
        Email us anytime at <a className="underline text-blue-700" href="mailto:nextlayer.in@gmail.com">nextlayer.in@gmail.com</a> for help with setup, templates, or troubleshooting!
      </li>
    </ul>

    <h2 className="font-bold text-2xl mb-4">Support & Contact</h2>
    <p className="mb-2">
      Still need help? <br/>
      <a className="underline text-blue-700" href="mailto:nextlayer.in@gmail.com">
        Contact our support team
      </a>{" "}
      — we respond within 24 hours.
    </p>

    <hr className="my-8"/>

    <div className="text-center text-base">
      <b>Ready to showcase your best work?</b><br />
      <Link
        to="/templates"
        className="inline-block mt-4 px-6 py-3 text-white bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full font-semibold shadow hover:from-pink-500 hover:to-violet-500 transition">
        Start Building Now
      </Link>
    </div>

    <div className="text-center text-xs opacity-75 mt-8">
      &copy; 2025 NextLayer. All rights reserved. Made with ❤️ in India.
    </div>
  </div>
  </div>
);

export default Documentation;
