import { education } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="px-6 py-28 relative">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl relative">
        {/* Label */}
        <p className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-blue-400">
          01 / About
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-16 leading-tight">
          Passionate about building
          <br />
          <span className="text-gray-500">& learning every day</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Bio card */}
          <div className="md:col-span-2 rounded-3xl border border-white/8 bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-colors duration-300">
            <div className="mb-4 text-xs font-mono text-gray-500 uppercase tracking-widest">Background</div>
            <p className="text-gray-300 leading-8 text-base">
              I'm a B.Tech Ed IT student at{' '}
              <span className="text-white font-medium">Kathmandu University Extension (Radiant College)</span>,
              deeply focused on full-stack development. I'm currently gaining hands-on experience
              as a Software Development Intern at{' '}
              <span className="text-white font-medium">SolveeTech Solutions</span>,
              where I work on real-world frontend and backend challenges.
            </p>
            <p className="mt-4 text-gray-400 leading-8 text-base">
              My goal is to become a well-rounded developer who can build scalable,
              clean, and beautiful software — one project at a time.
            </p>
          </div>

          {/* Education card */}
          <div className="rounded-3xl border border-blue-400/15 bg-blue-400/[0.03] p-8 hover:bg-blue-400/[0.06] transition-colors duration-300">
            <div className="mb-4 text-xs font-mono text-blue-400 uppercase tracking-widest">Education</div>
            <div className="space-y-1">
              <div className="text-white font-semibold text-sm leading-6">{education.degree}</div>
              <div className="text-gray-400 text-sm">{education.institution}</div>
              <div className="text-gray-500 text-xs font-mono mt-3">{education.location}</div>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-300 text-xs font-mono">{education.status}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Values row */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: '⚡', label: 'Fast Learner', desc: 'Picks up new technologies quickly' },
            { icon: '🎯', label: 'Detail-Oriented', desc: 'Clean, readable, maintainable code' },
            { icon: '🔧', label: 'Builder Mindset', desc: 'Projects over theory' },
            { icon: '🤝', label: 'Collaborative', desc: 'Thrives in team environments' },
          ].map(({ icon, label, desc }) => (
            <div key={label} className="rounded-2xl border border-white/6 bg-white/[0.02] p-5 hover:bg-white/[0.04] transition-colors duration-300">
              <div className="text-2xl mb-3">{icon}</div>
              <div className="text-white text-sm font-semibold mb-1">{label}</div>
              <div className="text-gray-500 text-xs leading-5">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
