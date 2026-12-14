import {motion} from 'motion/react';
import {useState} from 'react';
import {GROWTH_THEMES} from '../data/wrappedData';

export default function GrowthChapter() {
  const [activeIndex, setActiveIndex] = useState<string>('01');

  return (
    <section
      id="growth"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#080311] via-[#15082A] to-[#090312] overflow-hidden border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-16 w-[520px] h-[320px] rounded-full bg-[#FF6B2B]/12 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl space-y-3 mb-14"
        >
          <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B2B]">
            <span>Chapter 04</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="text-white/70">Personal Growth</span>
          </div>
          <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-[clamp(2.25rem,5.5vw,4.5rem)] text-white">
            NOT JUST CODE.{' '}
            <span className="bg-gradient-to-r from-[#FF6B2B] via-[#C8FF00] to-[#2E7DFF] bg-clip-text text-transparent">
              BETTER QUESTIONS.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-white/75 leading-relaxed">
            Tools change fast. The real shift in 2026 was how problems got framed
            before a single line was written.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {GROWTH_THEMES.map((theme, idx) => {
            const isSelected = activeIndex === theme.index;
            return (
              <motion.button
                key={theme.index}
                type="button"
                onClick={() => setActiveIndex(theme.index)}
                onMouseEnter={() => setActiveIndex(theme.index)}
                initial={{opacity: 0, y: 28}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{y: -6}}
                className={`group text-left relative rounded-3xl p-6 sm:p-8 border transition-all cursor-pointer flex flex-col justify-between min-h-[300px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00] ${
                  isSelected
                    ? 'bg-white/[0.07] border-white/25'
                    : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.05]'
                }`}
                style={{
                  boxShadow: isSelected ? `0 18px 50px -15px ${theme.glow}` : 'none',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      className="font-mono tabular-nums text-2xl sm:text-3xl font-bold"
                      style={{color: theme.accent}}
                    >
                      {theme.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-12 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: isSelected
                          ? theme.accent
                          : 'rgba(255,255,255,0.16)',
                      }}
                    />
                  </div>

                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                    {theme.title}
                  </h3>

                  <div
                    className="mt-1.5 text-xs font-mono uppercase tracking-wider"
                    style={{color: theme.accent}}
                  >
                    {theme.subtitle}
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                    {theme.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                    The question I kept asking
                  </div>
                  <div className="mt-1 text-sm font-medium text-white/90">
                    “{theme.promptQuestion}”
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
