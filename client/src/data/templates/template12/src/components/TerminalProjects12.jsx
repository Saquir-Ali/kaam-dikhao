const TerminalProjects12 = ({ data }) => {
  return (
    <div>
      <p className="text-green-600"># active_projects</p>
      {data.projects.map((project, i) => (
        <div key={i} className="ml-4 mt-2">
          <p className="text-green-400">
            <span className="text-green-600">[{project.status}]</span>{" "}
            {project.title}
          </p>
          <p className="text-green-300 ml-4">- {project.description}</p>
          <p className="text-green-500 ml-4">Tech: {project.tags.join(", ")}</p>
        </div>
      ))}
    </div>
  );
};

export default TerminalProjects12;
