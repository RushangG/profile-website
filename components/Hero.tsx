import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 px-6 pt-28 pb-16 md:py-0">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10">
        {/* Hero Text */}
        <div className="md:col-span-7 flex flex-col justify-center text-center md:text-left">
          <div className="inline-flex items-center justify-center md:justify-start gap-2 px-3.5 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-semibold w-fit mx-auto md:mx-0 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Open for full-stack developer roles
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
              Rushang Gajera
            </span>
          </h1>

          <p className="text-xl font-semibold text-zinc-300 mb-4">
            Full Stack Developer
          </p>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
            Full Stack Developer with industry experience building scalable ERP systems using React, Node.js, Express.js, PostgreSQL and MongoDB.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto text-center px-8 py-4 rounded-xl bg-white text-zinc-950 font-semibold hover:bg-zinc-200 transition-colors duration-200"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center px-8 py-4 rounded-xl border border-zinc-800 bg-zinc-900/30 text-white font-semibold hover:bg-zinc-900/70 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <span>Download Resume</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Hero Image / Avatar Illustration */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* Ambient rotating frame/border */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full opacity-60 blur-md" />
            
            {/* The Headshot */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-zinc-950 bg-zinc-900">
              <Image
                src="/profile.jfif"
                alt="Rushang Gajera Profile Photo"
                fill
                priority
                sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 384px"
                className="object-cover scale-105 hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
