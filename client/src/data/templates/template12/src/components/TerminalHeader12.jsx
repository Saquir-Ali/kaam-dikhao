const TerminalHeader12 = ({ user, host, command, setCommand }) => {
  return (
    <div className="border-b border-green-800 pb-2 mb-4">
      <div className="flex items-center gap-2">
        <span className="text-green-600">
          {user}@{host}:~
        </span>
        <input
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          className="bg-transparent border-none outline-none text-green-400 flex-1"
          autoFocus
        />
      </div>
    </div>
  );
};

export default TerminalHeader12;
