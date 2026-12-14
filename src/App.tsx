import {MotionConfig} from 'motion/react';
import {useEffect, useState} from 'react';
import FinaleChapter from './components/FinaleChapter';
import GrowthChapter from './components/GrowthChapter';
import HeroChapter from './components/HeroChapter';
import NavbarAndProgress from './components/NavbarAndProgress';
import ProjectsChapter from './components/ProjectsChapter';
import ShareModal from './components/ShareModal';
import TechChapter from './components/TechChapter';
import TravelChapter from './components/TravelChapter';

const CHAPTERS = [
  {id: 'intro', label: 'Intro'},
  {id: 'places', label: 'Places'},
  {id: 'stack', label: 'Stack'},
  {id: 'projects', label: 'Projects'},
  {id: 'growth', label: 'Growth'},
  {id: 'finale', label: '2027'},
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('intro');
  const [shareOpen, setShareOpen] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [replayKey]);

  const handleStartExploring = () => {
    const el = document.getElementById('places');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleReplay = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
    window.setTimeout(() => {
      setReplayKey((k) => k + 1);
      setActiveSection('intro');
    }, 350);
  };

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07030F] text-white">
        <NavbarAndProgress
          activeSection={activeSection}
          onOpenShare={() => setShareOpen(true)}
        />

        {/* Desktop Chapter Rail Indicator */}
        <aside
          aria-label="Chapter progress"
          className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = activeSection === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollToChapter(chapter.id)}
                aria-label={`Jump to ${chapter.label}`}
                className="group flex items-center gap-2.5 cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-widest transition-opacity ${
                    isActive
                      ? 'opacity-100 text-[#C8FF00]'
                      : 'opacity-0 group-hover:opacity-100 text-white/70'
                  }`}
                >
                  {chapter.label}
                </span>
                <span
                  className={`block rounded-full transition-all ${
                    isActive
                      ? 'w-2.5 h-6 bg-[#C8FF00]'
                      : 'w-2 h-2 bg-white/25 group-hover:bg-white/60'
                  }`}
                />
              </button>
            );
          })}
        </aside>

        <main>
          <HeroChapter
            replayKey={replayKey}
            onStartExploring={handleStartExploring}
          />
          <TravelChapter />
          <TechChapter />
          <ProjectsChapter />
          <GrowthChapter />
          <FinaleChapter
            onReplay={handleReplay}
            onOpenShare={() => setShareOpen(true)}
          />
        </main>

        <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} />
      </div>
    </MotionConfig>
  );
}
