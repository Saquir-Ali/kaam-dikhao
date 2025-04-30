//Template 1 Skills 

const Skills = ({ skills = [] }) => (
  <section id="skills" className="py-16 bg-white">
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2"
          >
            <span>{skill.name}</span>
            <span className="text-xs text-indigo-500">({skill.level}%)</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Skills;
