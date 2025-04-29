import { Link } from "react-router-dom";

export default function TemplateCard({ template }) {
  return (
    <div
      className="template-card flex flex-col justify-between p-4 bg-white rounded-2xl shadow-md border"
      key={template._id}
    >
      <div className="relative">
        <img
          src={template.previewUrl?.secure_url}
          alt={template.name}
          className="rounded-lg shadow-sm mb-4 object-cover h-[220px] w-full"
        />
        <div className="absolute top-2 right-2 bg-pink-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
          ₹{template.price === 0 ? "Free" : `${template.price} / 3 Months`}
        </div>
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">
        {template.name}
      </h3>
      <p className="text-sm text-slate-600 mb-4">{template.description}</p>
      <div className="mt-auto flex justify-between gap-3">
        <Link to={`/preview/${template.templateId}`} className="w-1/3">
          <button className="template-btn w-full">Preview</button>
        </Link>
        <Link to={`/create?template=${template.templateId}`} className="w-2/3">
          <button className="template-btn w-full">Create Your Own</button>
        </Link>
      </div>
    </div>
  );
}
