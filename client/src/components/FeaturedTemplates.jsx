import { Link } from "react-router-dom";
import template1 from "/templates/template1.png"; // Make sure to place real image assets
import template2 from "/templates/template2.png";
import template3 from "/templates/template3.png";
import template4 from "/templates/template4.png";

const templates = [
  {
    id: 1,
    title: "Modern Portfolio",
    image: template1,
    link: "/create?template=modern",
  },
  {
    id: 2,
    title: "Creative Resume",
    image: template2,
    link: "/create?template=creative",
  },
  {
    id: 3,
    title: "Developer CV",
    image: template3,
    link: "/create?template=developer",
  },
  {
    id: 4,
    title: "Minimal Showcase",
    image: template4,
    link: "/create?template=minimal",
  },
];

export default function FeaturedTemplates() {
  return (
    <section className="mt-16 px-6">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
        Featured Templates
      </h2>

      <div className="overflow-x-auto no-scrollbar">
        <div className="flex space-x-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className="min-w-[280px] max-w-sm bg-white shadow-lg rounded-xl p-4 transition hover:scale-105"
            >
              <img
                src={template.image}
                alt={template.title}
                className="rounded-md w-full h-44 object-cover mb-3"
              />
              <h3 className="text-lg font-semibold mb-2">{template.title}</h3>
              <Link
                to={template.link}
                className="inline-block text-sm text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition"
              >
                Use Template
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
