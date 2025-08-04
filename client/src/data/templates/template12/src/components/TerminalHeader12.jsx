const TerminalHeader12 = ({ user, host, command, setCommand }) => (
  <div className="border-b border-green-800 pb-2 mb-4 max-w-3xl mx-auto px-2 mt-4">
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-green-600 font-mono select-text whitespace-nowrap">
        {user}@{host}:~
      </span>
      
    </div>
  </div>
);

export default TerminalHeader12;
