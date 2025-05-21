const TerminalAbout12 = ({ data }) => {
  return (
    <div>
      <p className="text-green-600"># {data.user}.profile</p>
      <div className="ml-4 mt-2">
        {data.about.map((line, i) => (
          <p key={i} className="text-green-400">
            {line}
          </p>
        ))}
      </div>
      <p className="text-green-600 mt-4"># system_info</p>
      <pre className="ml-4 text-green-400">
        {`OS: Linux 6.5.0
  Shell: bash 5.2.15
  Editor: vim
  Theme: gruvbox`}
      </pre>
    </div>
  );
};

export default TerminalAbout12;
