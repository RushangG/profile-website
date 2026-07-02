export default function About() {
  const stats = [
    { label: "Degree Focus", value: "B.Tech" },
    { label: "Production Apps", value: "ERP" },
    { label: "Core Focus", value: "Full Stack" },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-xs uppercase tracking-widest text-violet-500 font-bold mb-3">About Me</h2>
          <p className="text-3xl sm:text-4xl font-bold text-white max-w-lg">
            Engineering solid software solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio Text */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-semibold text-white">My Background</h3>
            <p className="text-zinc-400 leading-relaxed">
              I'm **Rushang Gajera**, a Computer Engineering graduate from **Dharmsinh Desai University (DDU)**. My educational foundation has equipped me with deep analytical capabilities and a strong grasp of computer science fundamentals.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              I have worked as a **Full Stack Developer** at **Hexyloan Analysis Pvt. Ltd.** where I actively contributed to a production-level enterprise resource planning (ERP) system. This experience taught me how to architect modules that integrate with databases and serve user workflows.
            </p>
            <p className="text-zinc-400 leading-relaxed">
              I love building APIs, designing database schemas, and working with modern frontend technologies to deliver responsive and accessible applications.
            </p>
          </div>

          {/* Stats & Focus Areas */}
          <div className="lg:col-span-5 lg:pl-6 space-y-8 w-full">
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-900/50 border border-zinc-800/80 rounded-xl p-4 text-center hover:border-zinc-700 transition-colors duration-200"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xxs sm:text-xs text-zinc-500 font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Principles */}
            <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-6 space-y-4">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Engineering Principles</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-violet-900/50 text-violet-400 flex items-center justify-center text-xs font-bold">✓</span>
                  <p className="text-sm text-zinc-300"><strong>Data Modeling:</strong> Designing efficient PostgreSQL and MongoDB architectures.</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-900/50 text-cyan-400 flex items-center justify-center text-xs font-bold">✓</span>
                  <p className="text-sm text-zinc-300"><strong>Modular Interfaces:</strong> Creating decoupled, testable React components.</p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-fuchsia-900/50 text-fuchsia-400 flex items-center justify-center text-xs font-bold">✓</span>
                  <p className="text-sm text-zinc-300"><strong>ERP Scalability:</strong> Optimizing system flows and state handling for business logics.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
