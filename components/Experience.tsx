export default function Experience() {
  const experiences = [
    {
      company: "Hexyloan Analysis Pvt. Ltd.",
      role: "Software Developer",
      duration: "Dec 2025 - May 2026",
      description: [
        "Developed and maintained critical Enterprise Resource Planning (ERP) modules, improving day-to-day administrative workflows.",
        "Built and integrated robust REST APIs using Node.js and Express.js to facilitate seamless data communication between frontend and backend services.",
        "Optimized complex PostgreSQL relational queries and MongoDB document storage layouts to decrease data fetching latencies.",
        "Designed and implemented reusable React.js components to accelerate product development cycles and maintain design consistency.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-zinc-950 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-xs uppercase tracking-widest text-violet-500 font-bold mb-3">Journey</h2>
          <p className="text-3xl sm:text-4xl font-bold text-white max-w-lg">
            Professional Experience
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-12">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="relative pl-8 sm:pl-10 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-violet-500 before:to-cyan-400"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-violet-500 ring-4 ring-violet-950" />

              <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-6 hover:border-zinc-700 transition-colors duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                    <p className="text-sm font-semibold text-violet-400 mt-0.5">{exp.role}</p>
                  </div>
                  <span className="text-xs font-semibold text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800/50 self-start sm:self-center">
                    {exp.duration}
                  </span>
                </div>

                <ul className="space-y-3">
                  {exp.description.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2 text-zinc-400 text-sm leading-relaxed">
                      <span className="text-violet-500 select-none mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
