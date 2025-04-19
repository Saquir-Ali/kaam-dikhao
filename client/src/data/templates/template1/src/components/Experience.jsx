const Experience = ({ experience = [] }) => (
  <section id="experience" className="py-16 bg-white">
    <div className="max-w-4xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-10">Experience</h2>
      <div className="space-y-6">
        {experience.map((job, i) => (
          <div key={i} className="border-l-4 border-indigo-600 pl-4">
            <h3 className="text-xl font-semibold">{job.role}</h3>
            <p className="text-gray-700">{job.company}</p>
            <p className="text-sm text-gray-500">{job.time}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
