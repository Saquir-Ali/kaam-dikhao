const TerminalSkills12 = ({ data }) => {
  return (
    <div>
      <p className="text-green-600"># competency_matrix</p>
      <table className="mt-2 ml-4">
        <tbody>
          {data.skills.map((skill, i) => (
            <tr key={i}>
              <td className="pr-8 text-green-400">{skill.name}:</td>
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
