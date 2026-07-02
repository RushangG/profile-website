export default function Projects() {
  const projects = [
    {
      title: "SocialEcho Platform",
      description: "A feature-rich full-stack social networking platform enabling user communities, real-time comment threads, and group interaction models.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    },
    {
      title: "AccentAI",
      description: "An English accent detection application using machine learning models to analyze audio samples, integrated with a Spring Boot API backend.",
      tags: ["Spring Boot", "Machine Learning", "Python", "React.js"],
    },
    {
      title: "i-Medicare",
      description: "A comprehensive hospital management system mapping patient logs, doctor schedules, appointments, and inventory records.",
      tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS"],
    },
    {
      title: "WealthPlus",
      description: "A personal finance management platform offering budget tracking, expenditure visualization dashboards, and financial planning tools.",
      tags: ["Next.js", "TypeScript", "Chart.js", "MongoDB"],
    },
  ];

  return (
    <section id="projects" className="py-24 bg-zinc-950 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-xs uppercase tracking-widest text-violet-500 font-bold mb-3">Portfolio</h2>
          <p className="text-3xl sm:text-4xl font-bold text-white max-w-lg">
            Projects & Technical Works
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-zinc-700 transition-all duration-300 relative overflow-hidden"
            >
              {/* Radial Accent Glow on Hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-violet-600/10 to-cyan-500/0 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-500" />

              <div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="text-xs text-zinc-500 bg-zinc-900 border border-zinc-850 px-2.5 py-1 rounded-md font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
