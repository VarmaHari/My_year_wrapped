import {motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {TECH_STACK, type TechItem} from '../data/wrappedData';

const CATEGORIES = [
  'All',
  'AI & Agents',
  'Backend & APIs',
  'Databases & Infra',
  'Frontend & BaaS',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

const ACCENT_MAP: Record<
  TechItem['accent'],
  {text: string; border: string; bg: string; glow: string}
> = {
  lime: {
    text: 'text-[#C8FF00]',
    border: 'border-[#C8FF00]/35 hover:border-[#C8FF00]',
    bg: 'bg-[#C8FF00]/10 hover:bg-[#C8FF00]/18',
    glow: 'hover:shadow-[0_0_26px_rgba(200,255,0,0.22)]',
  },
  pink: {
    text: 'text-[#FF2D8D]',
    border: 'border-[#FF2D8D]/35 hover:border-[#FF2D8D]',
    bg: 'bg-[#FF2D8D]/10 hover:bg-[#FF2D8D]/18',
    glow: 'hover:shadow-[0_0_26px_rgba(255,45,141,0.22)]',
  },
  orange: {
    text: 'text-[#FF6B2B]',
    border: 'border-[#FF6B2B]/35 hover:border-[#FF6B2B]',
    bg: 'bg-[#FF6B2B]/10 hover:bg-[#FF6B2B]/18',
    glow: 'hover:shadow-[0_0_26px_rgba(255,107,43,0.22)]',
  },
  blue: {
    text: 'text-[#2E7DFF]',
    border: 'border-[#2E7DFF]/35 hover:border-[#2E7DFF]',
    bg: 'bg-[#2E7DFF]/10 hover:bg-[#2E7DFF]/18',
    glow: 'hover:shadow-[0_0_26px_rgba(46,125,255,0.22)]',
  },
};

export default function TechChapter() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [selectedTech, setSelectedTech] = useState<string>('LangGraph');

  const visibleCount = useMemo(
    () =>
      activeCategory === 'All'
        ? TECH_STACK.length
        : TECH_STACK.filter((t) => t.category === activeCategory).length,
    [activeCategory]
  );

  const selectedItem = useMemo(
    () => TECH_STACK.find((t) => t.name === selectedTech) ?? TECH_STACK[0],
    [selectedTech]
  );

  return (
    <section
      id="stack"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#080412] via-[#130728] to-[#07030F] overflow-hidden border-t border-white/10"
    >
      {/* Ambient Radial Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 w-[420px] h-[420px] rounded-full bg-[#C8FF00]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-16 w-[400px] h-[400px] rounded-full bg-[#FF2D8D]/12 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#C8FF00]">
              <span>Chapter 02</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="text-white/70">Technology Journey</span>
            </div>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-[clamp(2.25rem,5.5vw,4.5rem)] text-white">
              MORE CURIOUS.{' '}
              <span className="bg-gradient-to-r from-[#C8FF00] via-[#FF6B2B] to-[#FF2D8D] bg-clip-text text-transparent">
                MORE CAPABLE.
              </span>
            </h2>
            <p className="max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
              From backend APIs and distributed task queues to agentic workflows,
              vector memory, and frontend polish.
            </p>
          </div>

          <div className="font-mono tabular-nums text-xs sm:text-sm text-white/70">
            Showing <span className="text-[#C8FF00] font-semibold">{visibleCount}</span>{' '}
            of {TECH_STACK.length} technologies
          </div>
        </motion.div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                  isActive
                    ? 'bg-white text-[#07030F] shadow-sm'
                    : 'bg-white/[0.05] text-white/75 border border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Floating Animated Technology Badges Field */}
        <div className="relative rounded-3xl bg-[#0D051A]/85 border border-white/10 p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {TECH_STACK.map((tech, idx) => {
              const isMatched =
                activeCategory === 'All' || tech.category === activeCategory;
              const isSelected = selectedTech === tech.name;
              const palette = ACCENT_MAP[tech.accent];
              const floatY = idx % 2 === 0 ? -7 : 7;
              const duration = 4.2 + (idx % 5) * 0.65;

              return (
                <motion.button
                  key={tech.name}
                  type="button"
                  onClick={() => setSelectedTech(tech.name)}
                  initial={{opacity: 0, scale: 0.92}}
                  animate={{
                    y: isMatched ? [0, floatY, 0] : 0,
                    opacity: isMatched ? 1 : 0.22,
                    scale: isSelected ? 1.06 : isMatched ? 1 : 0.94,
                  }}
                  transition={{
                    y: {
                      duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.12,
                    },
                    opacity: {duration: 0.25},
                    scale: {duration: 0.25},
                  }}
                  whileHover={{scale: 1.08, y: -4}}
                  whileTap={{scale: 0.97}}
                  className={`relative px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                    palette.bg
                  } ${palette.border} ${palette.glow} ${
                    isSelected ? 'ring-2 ring-white/70' : ''
                  }`}
                >
                  <span
                    className={`font-display font-bold text-sm sm:text-base tracking-tight ${
                      isSelected ? 'text-white' : palette.text
                    }`}
                  >
                    {tech.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Focused Selection Readout */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-white/80">
              <span className="font-mono uppercase tracking-wider text-white/50">
                Selected
              </span>
              <span aria-hidden="true" className="text-white/30">
                /
              </span>
              <span className="font-display font-bold text-white">
                {selectedItem.name}
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="text-white/65">{selectedItem.category}</span>
            </div>
            <div className="text-white/50 font-mono text-xs">
              Click any badge or switch category tabs
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Kinetic Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-16 border-y border-white/10 py-3.5 overflow-hidden bg-white/[0.02]"
      >
        <div className="flex w-max animate-marquee gap-8 text-xs font-mono uppercase tracking-[0.22em] text-white/45">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0">
              <span>Python</span>
              <span className="text-[#C8FF00]">·</span>
              <span>FastAPI</span>
              <span className="text-[#FF2D8D]">·</span>
              <span>LangGraph</span>
              <span className="text-[#2E7DFF]">·</span>
              <span>Agentic AI</span>
              <span className="text-[#FF6B2B]">·</span>
              <span>Text-to-SQL</span>
              <span className="text-[#C8FF00]">·</span>
              <span>PostgreSQL</span>
              <span className="text-[#FF2D8D]">·</span>
              <span>Redis</span>
              <span className="text-[#2E7DFF]">·</span>
              <span>Docker</span>
              <span className="text-[#FF6B2B]">·</span>
              <span>React</span>
              <span className="text-[#C8FF00]">·</span>
              <span>Supabase</span>
              <span className="text-[#FF2D8D]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
