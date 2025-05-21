const TerminalFooter12 = ({ prompt }) => {
  return (
    <div className="mt-8 pt-4 border-t border-green-800">
      <div className="flex items-center gap-2">
        <span className="text-green-600">{prompt}</span>
        <span className="text-green-400 blink">_</span>
      </div>
    </div>
  );
};

export default TerminalFooter12;
