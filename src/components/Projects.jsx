import { projects } from '../data/portfolioData';

export function Projects() {
  return (
    <section id="projects" className="px-6 py-28 bg-white/[0.01] relative">
      <div className="absolute left-1/4 bottom-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl relative">
        <p className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-blue-400">
          04 / Projects
        </p>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Things I've
            <br />
            <span className="text-gray-500">built</span>
          </h2>
          <a
            href="https://github.com/TheRealLaxman"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-gray-400 hover:text-white font-mono transition-colors flex items-center gap-2"
          >
            All on GitHub ↗
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="group rounded-3xl border border-white/8 bg-[#0a0a10] overflow-hidden hover:border-white/15 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Project image placeholder */}
              <div
                className={`h-52 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="text-5xl font-black font-mono opacity-20"
                      style={{ color: project.accent }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="text-white/20 text-xs font-mono mt-2 tracking-widest uppercase">
                      Project
                    </div>
                  </div>
                </div>
                {/* Decorative grid */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '30px 30px',
                  }}
                />
              </div>

              <div className="p-7">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-gray-500">{project.year}</span>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-gray-500 hover:text-white transition-colors flex items-center gap-1"
                  >
                    GitHub ↗
                  </a>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-200 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/8 bg-white/3 px-3 py-1 text-xs font-mono text-gray-400"
                    >
                      {item}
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
