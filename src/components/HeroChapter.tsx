import {ArrowDownRight, Compass, Cpu, Layers, Sparkles} from 'lucide-react';
import {motion} from 'motion/react';

interface HeroChapterProps {
  replayKey: number;
  onStartExploring: () => void;
}

const CHAPTER_TILES = [
  {
    chapter: 'Chapter 01',
    title: '7 States & Delhi',
    subtitle: 'Across India',
    color: 'from-[#2E7DFF] to-[#13296E]',
    accent: '#2E7DFF',
    icon: Compass,
    target: 'places',
  },
  {
    chapter: 'Chapter 02',
    title: '24 Technologies',
    subtitle: 'AI, APIs & Infra',
    color: 'from-[#C8FF00] to-[#3B6600]',
    accent: '#C8FF00',
    icon: Cpu,
    target: 'stack',
  },
  {
    chapter: 'Chapter 03',
    title: '8 Projects Built',
    subtitle: 'Ideas shipped live',
    color: 'from-[#FF2D8D] to-[#6E0D3D]',
    accent: '#FF2D8D',
    icon: Layers,
    target: 'projects',
  },
  {
    chapter: 'Chapter 04',
    title: 'Better Questions',
    subtitle: 'Product & craft',
    color: 'from-[#FF6B2B] to-[#6B2306]',
    accent: '#FF6B2B',
    icon: Sparkles,
    target: 'growth',
  },
];

export default function HeroChapter({
  replayKey,
  onStartExploring,
}: HeroChapterProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      id="intro"
      key={replayKey}
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#16082E] via-[#0B0418] to-[#07030F]"
    >
      {/* Kinetic Spotify-Wrapped Gradient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#FF2D8D]/20 blur-[120px] animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-32 w-[520px] h-[520px] rounded-full bg-[#2E7DFF]/20 blur-[130px] animate-float-alt"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-[#C8FF00]/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Hero */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="flex items-center gap-3 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#C8FF00]"
            >
              <span>Year in Review</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-white/75">Learning, Building & Exploring</span>
            </motion.div>

            <motion.h1
              initial={{opacity: 0, y: 28}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="font-display font-extrabold tracking-[-0.04em] leading-[0.92] text-[clamp(3.25rem,8vw,6.75rem)] text-white"
            >
              <span className="block">2026</span>
              <span className="block bg-gradient-to-r from-[#C8FF00] via-[#FF2D8D] to-[#2E7DFF] bg-clip-text text-transparent">
                WRAPPED
              </span>
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
              className="max-w-xl text-lg sm:text-xl md:text-2xl text-white/85 font-normal leading-relaxed"
            >
              “A year of learning, building, exploring and turning curiosity into
              things I can share.”
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1]}}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onStartExploring}
                className="group relative inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#C8FF00] text-[#07030F] font-display font-extrabold text-sm sm:text-base tracking-wide uppercase hover:bg-[#d8ff4d] active:scale-[0.98] transition-all cursor-pointer shadow-[0_0_40px_rgba(200,255,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
              >
                <span>START EXPLORING</span>
                <motion.span
                  animate={{y: [0, 3, 0], x: [0, 2, 0]}}
                  transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
                  className="inline-flex"
                >
                  <ArrowDownRight className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              </button>
            </motion.div>
          </div>

          {/* Right Kinetic Wrapped Deck */}
          <motion.div
            initial={{opacity: 0, scale: 0.94}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-[#130824]/90 border border-white/10 p-5 sm:p-6 shadow-2xl overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C8FF00] via-[#FF2D8D] to-[#2E7DFF]"
              />

              <div className="flex items-center justify-between mb-5 text-xs font-mono text-white/60">
                <span>STORY CHAPTERS</span>
                <span className="tabular-nums">2026 · EDITION</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CHAPTER_TILES.map((tile, idx) => {
                  const Icon = tile.icon;
                  return (
                    <motion.button
                      key={tile.title}
                      type="button"
                      initial={{opacity: 0, y: 18}}
                      animate={{opacity: 1, y: 0}}
                      transition={{
                        duration: 0.5,
                        delay: 0.3 + idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{y: -4, scale: 1.02}}
                      whileTap={{scale: 0.98}}
                      onClick={() => scrollToSection(tile.target)}
                      className="group text-left rounded-2xl p-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tile.color} flex items-center justify-center mb-4`}
                      >
                        <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-white/55">
                        {tile.chapter}
                      </div>
                      <div className="mt-1 font-display font-bold text-base text-white group-hover:text-[#C8FF00] transition-colors">
                        {tile.title}
                      </div>
                      <div className="mt-0.5 text-xs text-white/65">
                        {tile.subtitle}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Key Chapter Counters Strip */}
      <motion.div
        initial={{opacity: 0, y: 18}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1]}}
        className="relative z-10 max-w-7xl mx-auto w-full pt-8 border-t border-white/10"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#2E7DFF]">
              07 + 01
            </div>
            <div className="mt-1 text-xs sm:text-sm text-white/65">
              States &amp; Delhi explored
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#C8FF00]">
              24
            </div>
            <div className="mt-1 text-xs sm:text-sm text-white/65">
              Technologies in the toolkit
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#FF2D8D]">
              08
            </div>
            <div className="mt-1 text-xs sm:text-sm text-white/65">
              Projects built &amp; shared
            </div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#FF6B2B]">
              03
            </div>
            <div className="mt-1 text-xs sm:text-sm text-white/65">
              Core mindset shifts
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
