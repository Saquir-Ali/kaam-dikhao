const TerminalContact12 = ({ data }) => {
  return (
    <div>
      <p className="text-green-600"># contact_methods</p>
      <div className="ml-4 mt-2">
        <p className="text-green-400">
          Email: <span className="text-green-300">hire@{data.user}.dev</span>
        </p>
        <p className="text-green-400 mt-2">
          Github: <span className="text-green-300">github.com/{data.user}</span>
        </p>
        <p className="text-green-400 mt-2">
          Keybase:{" "}
          <span className="text-green-300">keybase.io/{data.user}</span>
        </p>
      </div>
      <p className="text-green-600 mt-4"># gpg_fingerprint</p>
      <p className="ml-4 text-green-300">
        A1B2 C3D4 E5F6 7890 1234 5678 90AB CDEF 1234
      </p>
    </div>
  );
};

export default TerminalContact12;
