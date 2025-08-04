const TerminalSkills12 = ({ data }) => {
  return (
    <div className="max-w-3xl mx-auto overflow-auto px-2">
      <p className="text-green-600"># competency_matrix</p>
      <table className="mt-2 ml-4 max-w-full table-fixed">
        <tbody>
          {data.skills.map((skill, i) => (
            <tr key={i}>
              <td className="pr-8 text-green-400 whitespace-nowrap">{skill.name}:</td>
              <td className="text-green-300">{skill.level}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-green-600 mt-4"># legend</p>
      <p className="ml-4 text-green-400">■ = mastered □ = learning</p>
    </div>
  );
};

export default TerminalSkills12;
