import {RotateCcw, Share2} from 'lucide-react';
import {motion, useInView} from 'motion/react';
import {useEffect, useRef, useState} from 'react';

interface FinaleChapterProps {
  onReplay: () => void;
  onOpenShare: () => void;
}

export default function FinaleChapter({
  onReplay,
  onOpenShare,
}: FinaleChapterProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {once: false, amount: 0.35});
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    setProgress(0);
    let frame = 0;
    const target = 99;
    const step = () => {
      frame += 1;
      const eased = Math.min(target, Math.round((frame / 75) * target));
      setProgress(eased);
      if (eased < target) {
        rafId = window.requestAnimationFrame(step);
      }
    };
    let rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView]);

  return (
    <section
      id="finale"
      ref={ref}
      className="relative min-h-[88vh] flex flex-col justify-between py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#090312] via-[#190833] to-[#07030F] overflow-hidden border-t border-white/10"
    >
      {/* Cinematic Neon Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-[#FF2D8D]/20 via-[#2E7DFF]/15 to-[#C8FF00]/20 blur-[140px]"
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.24em] text-[#C8FF00] mb-6"
        >
          Final Chapter
        </motion.div>

        <motion.h2
          initial={{opacity: 0, scale: 0.94, y: 24}}
          whileInView={{opacity: 1, scale: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
          className="font-display font-extrabold tracking-[-0.04em] leading-[0.92] text-[clamp(2.75rem,8vw,6.25rem)] text-white"
        >
          THANK YOU,{' '}
          <span className="bg-gradient-to-r from-[#C8FF00] via-[#FF2D8D] to-[#2E7DFF] bg-clip-text text-transparent">
            2026
          </span>
        </motion.h2>

        {/* 2027 LOADING Kinetic Bar */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10 w-full max-w-md"
        >
          <div className="flex items-center justify-between text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-white/80 mb-2.5">
            <span>2027 LOADING...</span>
            <span className="tabular-nums text-[#C8FF00]">{progress}%</span>
          </div>
          <div className="h-3 w-full rounded-full bg-white/10 p-0.5 overflow-hidden border border-white/10">
            <motion.div
              initial={{scaleX: 0}}
              animate={isInView ? {scaleX: 0.99} : {scaleX: 0}}
              transition={{duration: 1.4, ease: [0.16, 1, 0.3, 1]}}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#C8FF00] via-[#FF2D8D] to-[#2E7DFF]"
            />
          </div>
        </motion.div>

        <motion.p
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10 max-w-2xl text-lg sm:text-2xl text-white/85 font-medium leading-relaxed"
        >
          More meaningful products. Deeper AI skills. New places. Bigger ideas.
        </motion.p>

        {/* Replay + Share Actions */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C8FF00] text-[#07030F] font-display font-extrabold text-sm sm:text-base hover:bg-[#d8ff4d] active:scale-[0.98] transition-all cursor-pointer shadow-[0_0_36px_rgba(200,255,0,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Replay 2026 Wrapped</span>
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/8 text-white border border-white/15 font-display font-bold text-sm sm:text-base hover:bg-white/15 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>Share This Wrapped</span>
          </button>
        </motion.div>
      </div>

      {/* Quiet Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto w-full pt-12 mt-16 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
        <span>2026 WRAPPED · A year of learning, building &amp; exploring</span>
        <button
          type="button"
          onClick={onReplay}
          className="hover:text-white transition-colors cursor-pointer"
        >
          Back to top
        </button>
      </footer>
    </section>
  );
}
