import React from "react";
import { ALI_PHOTO_URI, MOSIN_PHOTO_URI, PLATFORM_LINKDIN, PLATFORM_LOGO } from "../config/constantConfig";
import { useEffect } from "react";

function ScrollToTopOnMount() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}


const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100 font-inter px-4 py-10 sm:px-10">
    <div>
    <ScrollToTopOnMount />
      {/* About NextLayer */}
      <section className="max-w-6xl mx-auto bg-gray-850 p-8 sm:p-12 rounded-2xl shadow-2xl border border-gray-700 mb-16">
        <h1 className="text-center text-4xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500 mb-10">
          About NextLayer
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 items-center">
          <div className="md:col-span-3 space-y-6 text-gray-300">
            <p className="text-lg leading-relaxed">
              At NextLayer, we empower individuals to showcase their talents
              effortlessly. Your portfolio is your first impression, and we're
              here to make it count.
            </p>
            <div>
              <h2 className="text-2xl font-semibold text-cyan-400 mb-2">
                Our Mission
              </h2>
              <p className="text-lg leading-relaxed">
                We simplify the process of building professional, stunning, and
                customizable portfolios. Whether you're a student, professional,
                or creative, we help you stand out and unlock new opportunities.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-cyan-400 mb-2">
                What We Offer
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  <span className="text-cyan-300 font-medium">
                    Diverse templates:
                  </span>{" "}
                  From classic to futuristic themes like “Blue Sheds” or
                  “Galactic Skill Matrix”.
                </li>
                <li>
                  <span className="text-cyan-300 font-medium">
                    Effortless customization:
                  </span>{" "}
                  Tailor content, colors, and fonts to reflect your identity.
                </li>
                <li>
                  <span className="text-cyan-300 font-medium">
                    Instant publishing:
                  </span>{" "}
                  Get your portfolio live and shareable in minutes.
                </li>
              </ul>
            </div>
            <p className="text-lg">
              We’re passionate about helping you tell your story and seize your
              next big opportunity. Join a growing network of creators who trust
              NextLayer.
            </p>
            <p className="text-2xl font-bold text-center bg-gradient-to-r from-green-400 to-blue-500 text-transparent bg-clip-text">
              Build Your Future. Build with NextLayer.
            </p>
          </div>
          <div className="md:col-span-1 flex justify-center">
            <img
              src="/nextlayer.png"
              alt="NextLayer Logo"
              className="w-48 sm:w-60 h-auto object-contain rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Meet the Creators */}
      <section className="max-w-6xl mx-auto bg-gray-850 p-8 sm:p-12 rounded-2xl shadow-2xl border border-gray-700">
        <h2 className="text-center text-4xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-red-500 mb-12">
          Meet the Creators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Creator Card Template */}
          {[
            {
              name: "Mosin Shaikh",
              role: "Co-Founder & Backend Architect",
              desc: "Dedicated to building robust and scalable systems that power seamless user experiences. Focused on backend infrastructure, database management, and API design.",
              image:MOSIN_PHOTO_URI,
              border: "border-blue-400",
              nameColor: "text-blue-300",
              socials: {
                linkedin: "https://linkedin.com/in/yourprofile",
                github: "https://github.com/yourprofile",
                twitter: "https://twitter.com/yourprofile",
              },
            },
            {
              name: "Saquir Ali",
              role: "Co-Founder & Designer",
              desc: "Passionate about creating intuitive web experiences and empowering users to build their online presence. Specializing in front-end development and user interface design.",
              image:ALI_PHOTO_URI,
              border: "border-purple-400",
              nameColor: "text-purple-300",
              socials: {
                linkedin: "https://linkedin.com/in/saquirali",
                github: "https://github.com/saquirali",
                twitter: "https://twitter.com/saquirali",
              },
            },
          ].map((profile, i) => (
            <div
              key={i}
              className="bg-gray-750 p-6 rounded-xl shadow-lg border border-gray-600 text-center transform hover:scale-105 transition-transform duration-300"
            >
              <img
                src={profile.image}
                alt={profile.name}
                className={`w-32 h-32 mx-auto rounded-full object-cover border-4 ${profile.border} mb-4 shadow-md`}
              />
              <h3 className={`text-2xl font-bold mb-1 ${profile.nameColor}`}>
                {profile.name}
              </h3>
              <p className="text-sm text-gray-400 mb-3">{profile.role}</p>
              <p className="text-sm text-gray-300 mb-4 leading-relaxed">
                {profile.desc}
              </p>
              <div className="flex justify-center space-x-4">
                {Object.entries(profile.socials).map(([key, url]) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition"
                  >
                    <i className={`fab fa-${key} text-xl`} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
};

export default AboutPage;
