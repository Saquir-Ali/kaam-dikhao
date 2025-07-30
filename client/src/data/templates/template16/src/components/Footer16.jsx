// src/templates/template16/Footer16.jsx
const Footer16 = ({ name }) => (
  <footer className="py-7 px-4 bg-gradient-to-r from-pink-950 via-blue-900 to-gray-900 text-gray-300 text-center rounded-t-2xl mt-10">
    <div className="font-mono flex flex-wrap justify-center items-center gap-2 text-sm text-center">
      <span className="font-semibold">
        {name.split(" ")[0]}'s Portfolio — Made with
      </span>
      <span className="text-pink-400 mx-1" aria-label="love">❤️</span>
      <span>and NextLayer</span>
    </div>
    <div className="mt-2 text-xs opacity-70">&copy; 2025 NextLayer. All rights reserved.</div>
  </footer>
);

export default Footer16;
