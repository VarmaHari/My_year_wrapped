import {ArrowUpRight, Info, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {PROJECTS, type ProjectItem} from '../data/wrappedData';

function ProjectArtwork({project}: {project: ProjectItem}) {
  switch (project.motif) {
    case 'sql':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full" aria-hidden="true">
          <rect x="20" y="22" width="110" height="32" rx="8" fill="#C8FF00" fillOpacity="0.16" stroke="#C8FF00" strokeOpacity="0.6" />
          <rect x="190" y="22" width="110" height="32" rx="8" fill="#2E7DFF" fillOpacity="0.18" stroke="#2E7DFF" strokeOpacity="0.6" />
          <rect x="105" y="88" width="110" height="32" rx="8" fill="#FF2D8D" fillOpacity="0.18" stroke="#FF2D8D" strokeOpacity="0.6" />
          <path d="M 130 38 L 190 38 M 245 54 L 185 88 M 75 54 L 135 88" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="75" y="42" textAnchor="middle" fill="#C8FF00" className="font-mono text-[10px]">AGENT GRAPH</text>
          <text x="245" y="42" textAnchor="middle" fill="#7FB0FF" className="font-mono text-[10px]">SQLGLOT AST</text>
          <text x="160" y="108" textAnchor="middle" fill="#FF79B8" className="font-mono text-[10px]">VERIFIED QUERY</text>
        </svg>
      );
    case 'cache':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full" aria-hidden="true">
          {[0, 1, 2].map((ring) => (
            <circle
              key={ring}
              cx="160"
              cy="70"
              r={24 + ring * 20}
              fill="none"
              stroke="#2E7DFF"
              strokeOpacity={0.6 - ring * 0.16}
              strokeWidth="1.5"
              strokeDasharray={ring === 1 ? '6 4' : undefined}
            />
          ))}
          <circle cx="160" cy="70" r="10" fill="#C8FF00" />
          <text x="160" y="128" textAnchor="middle" fill="rgba(255,255,255,0.6)" className="font-mono text-[10px]">SEMANTIC CACHE HIT</text>
        </svg>
      );
    case 'fit':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full" aria-hidden="true">
          <circle cx="132" cy="70" r="38" fill="#FF2D8D" fillOpacity="0.16" stroke="#FF2D8D" strokeOpacity="0.7" />
          <circle cx="188" cy="70" r="38" fill="#FF6B2B" fillOpacity="0.16" stroke="#FF6B2B" strokeOpacity="0.7" />
          <circle cx="160" cy="70" r="8" fill="#FFFFFF" />
        </svg>
      );
    case 'track':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full" aria-hidden="true">
          {[32, 66, 100].map((y, idx) => (
            <g key={y}>
              <rect x="34" y={y} width={150 + idx * 42} height="16" rx="8" fill={idx === 2 ? '#FF6B2B' : '#FFFFFF'} fillOpacity={idx === 2 ? 0.75 : 0.14} />
              <circle cx="24" cy={y + 8} r="4" fill={idx === 2 ? '#C8FF00' : '#FF2D8D'} />
            </g>
          ))}
        </svg>
      );
    case 'campus':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="28" width="66" height="84" rx="12" fill="#C8FF00" fillOpacity="0.14" stroke="#C8FF00" strokeOpacity="0.5" />
          <rect x="127" y="20" width="66" height="92" rx="12" fill="#FF6B2B" fillOpacity="0.18" stroke="#FF6B2B" strokeOpacity="0.6" />
          <rect x="210" y="34" width="66" height="78" rx="12" fill="#2E7DFF" fillOpacity="0.16" stroke="#2E7DFF" strokeOpacity="0.5" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full" aria-hidden="true">
          <circle cx="160" cy="70" r="46" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
          <path d="M 160 24 A 46 46 0 1 1 118 90" fill="none" stroke="#2E7DFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="160" y1="70" x2="160" y2="42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="160" y1="70" x2="184" y2="70" stroke="#C8FF00" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="160" cy="70" r="4" fill="#FFFFFF" />
        </svg>
      );
    case 'lighthouse':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full" aria-hidden="true">
          <polygon points="160,36 290,12 290,62" fill="#FF2D8D" fillOpacity="0.22" />
          <polygon points="160,36 30,18 30,54" fill="#2E7DFF" fillOpacity="0.18" />
          <polygon points="146,120 153,40 167,40 174,120" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.5)" />
          <circle cx="160" cy="36" r="7" fill="#C8FF00" />
          <path d="M 40 122 Q 100 112 160 122 T 280 122" fill="none" stroke="#2E7DFF" strokeOpacity="0.6" strokeWidth="2" />
        </svg>
      );
    case 'navratri':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-full" aria-hidden="true">
          <polygon points="160,22 204,70 160,118 116,70" fill="#FF6B2B" fillOpacity="0.25" stroke="#FF6B2B" strokeWidth="2" />
          <polygon points="160,38 188,70 160,102 132,70" fill="#C8FF00" fillOpacity="0.25" stroke="#C8FF00" strokeWidth="2" />
          <circle cx="84" cy="70" r="18" fill="#FF2D8D" fillOpacity="0.24" stroke="#FF2D8D" />
          <circle cx="236" cy="70" r="18" fill="#2E7DFF" fillOpacity="0.24" stroke="#2E7DFF" />
        </svg>
      );
  }
}

export default function ProjectsChapter() {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!activeModalProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModalProject]);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#07030F] via-[#120722] to-[#080311] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#FF2D8D]">
              <span>Chapter 03</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="text-white/70">Projects I Built</span>
            </div>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-[clamp(2.25rem,5.5vw,4.5rem)] text-white">
              IDEAS TURNED{' '}
              <span className="bg-gradient-to-r from-[#FF2D8D] via-[#FF6B2B] to-[#C8FF00] bg-clip-text text-transparent">
                LIVE.
              </span>
            </h2>
            <p className="max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
              Eight builds across agentic analytics, semantic caching, career tools,
              campus communities, interactive fiction, and cultural illustration.
            </p>
          </div>

          <div className="font-mono tabular-nums text-xs sm:text-sm text-white/65">
            08 Shipped Explorations
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => {
            const isFeatured = idx === 0;
            return (
              <motion.article
                key={project.id}
                initial={{opacity: 0, y: 26}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{y: -6}}
                className={`group relative flex flex-col justify-between rounded-3xl bg-[#130926]/90 border border-white/10 hover:border-white/25 p-5 sm:p-6 transition-colors ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  {/* Bespoke Kinetic Visual Preview */}
                  <div
                    className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${project.gradientClass} border border-white/10 mb-5 ${
                      isFeatured ? 'h-44 sm:h-52' : 'h-36'
                    }`}
                  >
                    <ProjectArtwork project={project} />
                    <div className="absolute top-3 left-3 font-mono tabular-nums text-xs font-semibold text-white/75">
                      {project.index}
                    </div>
                  </div>

                  {/* Unboxed Category Metadata */}
                  <div className="text-xs font-mono text-white/55 mb-2">
                    {project.category}
                  </div>

                  {/* Project Title */}
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight group-hover:text-[#C8FF00] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base text-white/75 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Clean Unboxed Stack Line */}
                  <div className="mt-4 text-xs text-white/55 font-mono">
                    {project.stack.join(' · ')}
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#07030F] transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      style={{backgroundColor: project.accentColor}}
                    >
                      <span>Open Project</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#07030F] transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      style={{backgroundColor: project.accentColor}}
                    >
                      <span>Explore Architecture</span>
                      <Info className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-medium text-white/65 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                  >
                    Details
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{opacity: 0, scale: 0.95, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.95, y: 12}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#140A26] border border-white/15 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-white/55">
                    {activeModalProject.index} · {activeModalProject.category}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-white"
                  >
                    {activeModalProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                className={`mt-5 h-36 rounded-2xl overflow-hidden bg-gradient-to-br ${activeModalProject.gradientClass} border border-white/10`}
              >
                <ProjectArtwork project={activeModalProject} />
              </div>

              <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed">
                {activeModalProject.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeModalProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white/75"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{backgroundColor: activeModalProject.accentColor}}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-white/10 text-xs font-mono text-white/60">
                Stack: {activeModalProject.stack.join(' · ')}
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white/75 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Close
                </button>
                {activeModalProject.url && (
                  <a
                    href={activeModalProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#07030F] transition-transform active:scale-[0.98]"
                    style={{backgroundColor: activeModalProject.accentColor}}
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
