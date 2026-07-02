export default function Skills() {
  const skillCategories = [
    {
      title: "Languages & Core",
      skills: ["JavaScript", "Python", "TypeScript", "HTML5 & CSS3"],
    },
    {
      title: "Frontend Frameworks",
      skills: ["React.js", "Next.js", "Tailwind CSS"],
    },
    {
      title: "Backend & Databases",
      skills: ["Node.js", "Express.js", "Django", "PostgreSQL", "MongoDB"],
    },
    {
      title: "Tools & Versioning",
      skills: ["Git", "GitHub", "REST APIs", "Docker"],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-zinc-950 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-xs uppercase tracking-widest text-violet-500 font-bold mb-3">Skills</h2>
          <p className="text-3xl sm:text-4xl font-bold text-white max-w-lg">
            Technical Skillsets & Tools
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, catIdx) => (
            <div
              key={catIdx}
              className="bg-zinc-900/20 border border-zinc-800/80 rounded-2xl p-6 hover:border-zinc-700/50 transition-all duration-300"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="text-sm text-white bg-zinc-900/60 border border-zinc-850 hover:border-violet-500/60 px-3.5 py-1.5 rounded-xl font-medium transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
