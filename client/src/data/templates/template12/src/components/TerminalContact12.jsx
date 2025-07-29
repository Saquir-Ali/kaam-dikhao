import { FiHeart } from "react-icons/fi";

const TerminalContact12 = ({ data = [] }) => {
  return (
    <div>
      <p className="text-green-600"># contact_methods</p>
      <div className="ml-4 mt-2">
        {data.map((item, i) => (
          <p key={i} className="text-green-400 mt-2 break-all">
            {item.platform}:{" "}
            <span className="text-green-300">{item.url}</span>
          </p>
        ))}
      </div>
      <p className="text-green-600 mt-4"># gpg_fingerprint</p>
      <p className="ml-4 text-green-300">
        A1B2 C3D4 E5F6 7890 1234 5678 90AB CDEF 1234
      </p>
      {/* Branded Attribution */}
      <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-mono text-green-500">
        <span>// Contact Section — Made with</span>
        <FiHeart className="inline text-pink-400" aria-label="love" />
        <span>
          and{" "}
          <a
            href="https://nextlayer.so"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 underline hover:text-pink-400"
            aria-label="Visit NextLayer website"
          >
            NextLayer
          </a>
        </span>
      </div>
    </div>
  );
};

export default TerminalContact12;
