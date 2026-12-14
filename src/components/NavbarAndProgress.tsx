import {Share2} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';

interface NavbarAndProgressProps {
  activeSection: string;
  onOpenShare: () => void;
}

const NAV_LINKS = [
  {id: 'intro', label: 'Intro'},
  {id: 'places', label: 'Places'},
  {id: 'stack', label: 'Stack'},
  {id: 'projects', label: 'Projects'},
  {id: 'growth', label: 'Growth'},
];

export default function NavbarAndProgress({
  activeSection,
  onOpenShare,
}: NavbarAndProgressProps) {
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#07030F]/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('intro')}
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#C8FF00] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00]"
        >
          2026 WRAPPED
        </button>

        <nav
          aria-label="Chapters"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF00] ${
                  isActive ? 'text-white' : 'hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-[#C8FF00] via-[#FF2D8D] to-[#2E7DFF]"
                    transition={{type: 'spring', stiffness: 380, damping: 30}}
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C8FF00] text-[#07030F] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#d8ff4d] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div className="h-[3px] w-full bg-white/10 overflow-hidden">
        <motion.div
          aria-hidden="true"
          style={{scaleX}}
          className="h-full origin-left bg-gradient-to-r from-[#C8FF00] via-[#FF2D8D] to-[#2E7DFF]"
        />
      </div>
    </header>
  );
}
