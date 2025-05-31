const TerminalExperience12 = ({ data }) => {
  return (
    <div>
      <p className="text-green-600"># employment_history</p>
      {data.experience.map((job, i) => (
        <div key={i} className="ml-4 mt-2">
          <p className="text-green-400">
            <span className="text-green-600">{job.time}</span> {job.role} @{" "}
            {job.company}
          </p>
          <ul className="ml-4">
            {job.achievements.map((achievement, j) => (
              <li key={j} className="text-green-300">
                - {achievement}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default TerminalExperience12;
