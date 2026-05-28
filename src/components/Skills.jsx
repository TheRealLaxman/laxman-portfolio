import { useState } from 'react';
import { skills } from '../data/portfolioData';

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

const categoryColors = {
  Frontend: 'text-blue-400 border-blue-400/20 bg-blue-400/5',
  Backend: 'text-purple-400 border-purple-400/20 bg-purple-400/5',
  Database: 'text-orange-400 border-orange-400/20 bg-orange-400/5',
  Tools: 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5',
};

const barColors = {
  Frontend: 'from-blue-500 to-blue-400',
  Backend: 'from-purple-500 to-purple-400',
  Database: 'from-orange-500 to-orange-400',
  Tools: 'from-emerald-500 to-emerald-400',
};

export function Skills() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="px-6 py-28 bg-white/[0.01] relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl relative">
        <p className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-blue-400">
          02 / Skills
        </p>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Technologies
            <br />
            <span className="text-gray-500">I work with</span>
          </h2>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wide border transition-all duration-200 ${
                  active === cat
                    ? 'border-blue-400/40 bg-blue-400/10 text-blue-300'
                    : 'border-white/10 text-gray-500 hover:border-white/20 hover:text-gray-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill) => (
            <div
              key={skill.name}
              className="rounded-2xl border border-white/6 bg-[#0a0a10] p-5 hover:border-white/12 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-white text-sm font-medium">{skill.name}</div>
                  <span
                    className={`text-xs font-mono border rounded-full px-2 py-0.5 mt-1 inline-block ${categoryColors[skill.category]}`}
                  >
                    {skill.category}
                  </span>
                </div>
                <div className="text-2xl font-bold font-mono text-white/20 group-hover:text-white/30 transition-colors">
                  {skill.level}
                  <span className="text-xs">%</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${barColors[skill.category]} transition-all duration-700`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
