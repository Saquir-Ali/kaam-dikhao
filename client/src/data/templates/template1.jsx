import { useState } from "react";

const defaultData = {
  name: "Mosin Shaikh",
  title: "Creative Designer",
  bio: "Passionate about building beautiful and functional UIs.",
  email: "johndoe@email.com",
};

export default function Template1({ data = {} }) {
  // Merge the incoming data with default data
  const [finalData, setFinalData] = useState({ ...defaultData, ...data });

  // Handle input changes dynamically
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFinalData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md">
      <h1 className="text-3xl font-bold text-slate-800">
        <input
          type="text"
          name="name"
          value={finalData.fullName}
          onChange={handleChange}
          className="bg-transparent border-none text-3xl font-bold text-slate-800 focus:outline-none"
        />
      </h1>
      <h2 className="text-xl text-slate-600">
        <input
          type="text"
          name="title"
          value={finalData.title}
          onChange={handleChange}
          className="bg-transparent border-none text-xl text-slate-600 focus:outline-none"
        />
      </h2>
      <p className="mt-4 text-slate-700">
        <textarea
          name="bio"
          value={finalData.bio}
          onChange={handleChange}
          rows="4"
          className="bg-transparent border-none text-slate-700 focus:outline-none w-full resize-none"
        />
      </p>
      <div className="mt-4 text-sm text-slate-500">
        <label>Email: </label>
        <input
          type="email"
          name="email"
          value={finalData.email}
          onChange={handleChange}
          className="bg-transparent border-none text-slate-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
