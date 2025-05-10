// import React from "react";

// export const SocialField = ({
//   socialData,
//   onChange,
//   availableOptions = [], }) => {
//   const handleChange = (key, value) => {
//     onChange({
//       ...socialData,
//       [key]: value,
//     });
//   };
//   const removeField = (keyToRemove) => {
//     const updated = { ...socialData };
//     delete updated[keyToRemove];
//     onChange(updated);
//   };

//   const addAllFields = () => {
//     const updated = { ...socialData };
//     availableOptions.forEach((key) => {
//       if (!updated.hasOwnProperty(key)) {
//         updated[key] = "";
//       }
//     });
//     onChange(updated);
//   };

//   const missingFields = availableOptions.filter((opt) => !socialData.hasOwnProperty(opt));

//   return (
//     <div className="space-y-3">
//       {Object.entries(socialData).map(([key, value]) => (
//         <div key={key} className="space-y-1">
//           <label className="text-sm font-medium text-gray-600 capitalize">
//             {key}
//           </label>
//           <input
//             type="text"
//             placeholder={`Enter ${key} URL`}
//             value={value}
//             onChange={(e) => handleChange(key, e.target.value)}
//             className="w-full border rounded px-2 py-1"
//           />
//           <button
//             type="button"
//             onClick={() => removeField(key)}
//             className="text-red-500 text-xs hover:underline"
//           >
//             Remove {key}
//           </button>
//         </div>
//       ))}

//       {missingFields.length > 0 && (
//         <button
//           type="button"
//           onClick={addAllFields}
//           className="text-blue-600 text-sm hover:underline mt-2"
//         >
//           + Add Social Links
//         </button>
//       )}
//     </div>
//   );
// };



export const SocialField = ({ socialData = [], onChange, max = 4 }) => {
  const handleChange = (index, key, value) => {
    const updated = [...socialData];
    updated[index] = { ...updated[index], [key]: value };
    onChange(updated);
  };

  const addSocial = () => {
    if (socialData.length >= max) return;
    onChange([...socialData, { platform: "", url: "" }]);
  };

  const removeSocial = (index) => {
    const updated = socialData.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {socialData.map((social, idx) => (
        <div key={idx} className="space-y-2 border p-3 rounded bg-gray-50">
          <input
            type="text"
            placeholder="Platform (e.g., GitHub)"
            value={social.platform}
            onChange={(e) => handleChange(idx, "platform", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <input
            type="text"
            placeholder="Enter URL"
            value={social.url}
            onChange={(e) => handleChange(idx, "url", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
          <button
            type="button"
            onClick={() => removeSocial(idx)}
            className="text-red-500 text-sm hover:underline"
          >
            Remove
          </button>
        </div>
      ))}

      {socialData.length < max && (
        <button
          type="button"
          onClick={addSocial}
          className="text-blue-600 text-sm hover:underline mt-2"
        >
          + Add Social Link
        </button>
      )}

      {socialData.length >= max && (
        <p className="text-xs text-gray-500 mt-1">
          Maximum of {max} social links reached.
        </p>
      )}
    </div>
  );
};
