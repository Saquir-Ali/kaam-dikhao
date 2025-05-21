const TwitterMedia13 = ({ projects }) => {
  return (
    <div
      className="overflow-y-auto"
      style={{ maxHeight: "calc(100vh - 200px)" }}
    >
      {projects.map((project) => (
        <div
          key={project.id}
          className="p-4 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-lg">{project.title}</h3>
            <span className="text-xs bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 px-2 py-1 rounded-full">
              {project.ratio}
            </span>
          </div>

          <p className="mb-3">{project.description}</p>

          <div className="bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden mb-3">
            <img
              src={project.media}
              alt={project.title}
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-200 dark:bg-gray-800 rounded-full text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex justify-between text-gray-500 text-sm">
            <span className="text-pink-500 font-bold">
              {project.likes} likes
            </span>
            <span>View analytics</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TwitterMedia13;
