import {MapPin, Navigation, Play, RotateCw} from 'lucide-react';
import {motion, useInView} from 'motion/react';
import {useEffect, useMemo, useRef, useState} from 'react';
import {INDIA_OUTLINE_PATH, TRAVEL_STOPS} from '../data/wrappedData';

function buildCurvePath(
  a: {x: number; y: number},
  b: {x: number; y: number},
  bend: number
): string {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const cx = mx - dy * bend;
  const cy = my + dx * bend;
  return `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
}

export default function TravelChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, {once: true, amount: 0.25});

  const [selectedId, setSelectedId] = useState<string>(TRAVEL_STOPS[0].id);
  const [routeCycle, setRouteCycle] = useState(0);
  const [isAutoTouring, setIsAutoTouring] = useState(false);

  const selectedStop = useMemo(
    () => TRAVEL_STOPS.find((s) => s.id === selectedId) ?? TRAVEL_STOPS[0],
    [selectedId]
  );

  // Curved connecting travel routes linking all 7 states and Delhi
  const routeSegments = useMemo(() => {
    const bends = [0.22, -0.25, 0.2, -0.22, 0.24, -0.2, 0.22];
    return TRAVEL_STOPS.slice(0, -1).map((stop, idx) => {
      const next = TRAVEL_STOPS[idx + 1];
      return {
        id: `${stop.id}-${next.id}`,
        d: buildCurvePath(stop.marker, next.marker, bends[idx % bends.length]),
        fromColor: stop.accent,
        toColor: next.accent,
      };
    });
  }, []);

  useEffect(() => {
    if (!isAutoTouring) return;
    const timer = window.setInterval(() => {
      setSelectedId((prev) => {
        const idx = TRAVEL_STOPS.findIndex((s) => s.id === prev);
        return TRAVEL_STOPS[(idx + 1) % TRAVEL_STOPS.length].id;
      });
    }, 1900);
    return () => window.clearInterval(timer);
  }, [isAutoTouring]);

  const handleReplayRoute = () => {
    setRouteCycle((c) => c + 1);
    setSelectedId(TRAVEL_STOPS[0].id);
  };

  return (
    <section
      id="places"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#07030F] via-[#100622] to-[#080412] overflow-hidden border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 w-[440px] h-[440px] rounded-full bg-[#2E7DFF]/15 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto">
        {/* Chapter Header */}
        <motion.div
          initial={{opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-[#2E7DFF]">
              <span>Chapter 01</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="text-white/70">Travel &amp; Exploration</span>
            </div>
            <h2 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-[clamp(2.25rem,5.5vw,4.5rem)] text-white">
              THE YEAR WENT{' '}
              <span className="bg-gradient-to-r from-[#2E7DFF] via-[#C8FF00] to-[#FF2D8D] bg-clip-text text-transparent">
                PLACES.
              </span>
            </h2>
            <p className="max-w-xl text-base sm:text-lg text-white/75 leading-relaxed">
              Seven states and Delhi across mountains, plains, deserts, and
              coastlines — every pin a new perspective carried back to the desk.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsAutoTouring((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                isAutoTouring
                  ? 'bg-[#C8FF00] text-[#07030F] border-[#C8FF00]'
                  : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
              }`}
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAutoTouring ? 'Pause Route Tour' : 'Tour All 8 Stops'}</span>
            </button>
            <button
              type="button"
              onClick={handleReplayRoute}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-white/5 text-white border border-white/15 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]"
            >
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay Routes</span>
            </button>
          </div>
        </motion.div>

        {/* Map + Destination Inspector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Interactive Map of India */}
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 relative rounded-3xl bg-[#130825]/90 border border-white/10 p-4 sm:p-6 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center justify-between text-xs font-mono text-white/60 mb-2">
              <span className="inline-flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#C8FF00]" aria-hidden="true" />
                <span>INDIA · 2026 ROUTE MAP</span>
              </span>
              <span className="tabular-nums">7 STATES + DELHI</span>
            </div>

            <div className="relative w-full max-w-[540px] mx-auto aspect-[580/610]">
              <svg
                viewBox="0 0 580 610"
                role="img"
                aria-label="Animated map of India highlighting Himachal Pradesh, Uttarakhand, Delhi, Uttar Pradesh, Rajasthan, Madhya Pradesh, Gujarat, and Maharashtra"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <filter id="markerGlow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="indiaFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1D1136" />
                    <stop offset="100%" stopColor="#0E071B" />
                  </linearGradient>
                </defs>

                {/* Base India Silhouette */}
                <path
                  d={INDIA_OUTLINE_PATH}
                  fill="url(#indiaFill)"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />

                {/* Highlighted State Polygons */}
                {TRAVEL_STOPS.map((stop, idx) => {
                  const isSelected = stop.id === selectedStop.id;
                  return (
                    <motion.polygon
                      key={stop.id}
                      points={stop.polygon}
                      initial={{opacity: 0}}
                      animate={
                        isInView
                          ? {
                              opacity: isSelected ? 0.92 : 0.45,
                              scale: isSelected ? 1.015 : 1,
                            }
                          : {opacity: 0}
                      }
                      transition={{
                        duration: 0.45,
                        delay: isInView ? idx * 0.07 : 0,
                      }}
                      onClick={() => {
                        setIsAutoTouring(false);
                        setSelectedId(stop.id);
                      }}
                      fill={stop.accent}
                      fillOpacity={isSelected ? 0.42 : 0.2}
                      stroke={stop.accent}
                      strokeWidth={isSelected ? 2.2 : 1.2}
                      strokeLinejoin="round"
                      className="cursor-pointer transition-opacity"
                    />
                  );
                })}

                {/* Animated Curved Travel Routes */}
                <g key={routeCycle}>
                  {routeSegments.map((seg, idx) => (
                    <g key={seg.id}>
                      {/* Subtle underlying track */}
                      <path
                        d={seg.d}
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      {/* Animated neon route beam */}
                      <motion.path
                        d={seg.d}
                        fill="none"
                        stroke={seg.toColor}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        filter="url(#markerGlow)"
                        initial={{pathLength: 0, opacity: 0}}
                        animate={
                          isInView
                            ? {pathLength: 1, opacity: 0.95}
                            : {pathLength: 0, opacity: 0}
                        }
                        transition={{
                          duration: 0.85,
                          delay: 0.35 + idx * 0.16,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    </g>
                  ))}
                </g>

                {/* Glowing Destination Markers */}
                {TRAVEL_STOPS.map((stop, idx) => {
                  const isSelected = stop.id === selectedStop.id;
                  return (
                    <g
                      key={stop.id}
                      className="cursor-pointer"
                      onClick={() => {
                        setIsAutoTouring(false);
                        setSelectedId(stop.id);
                      }}
                    >
                      {/* Expanding pulse ring */}
                      <motion.circle
                        cx={stop.marker.x}
                        cy={stop.marker.y}
                        r={isSelected ? 15 : 9}
                        fill="none"
                        stroke={stop.accent}
                        strokeWidth={isSelected ? 2 : 1.2}
                        initial={{scale: 0.6, opacity: 0}}
                        animate={
                          isInView
                            ? {
                                scale: isSelected ? [0.85, 1.55, 0.85] : [0.9, 1.25, 0.9],
                                opacity: isSelected ? [0.9, 0.15, 0.9] : [0.55, 0.15, 0.55],
                              }
                            : {opacity: 0}
                        }
                        transition={{
                          duration: isSelected ? 1.8 : 2.6,
                          repeat: Infinity,
                          delay: idx * 0.15,
                          ease: 'easeInOut',
                        }}
                        style={{
                          transformOrigin: `${stop.marker.x}px ${stop.marker.y}px`,
                        }}
                      />

                      {/* Core glowing pin */}
                      <motion.circle
                        cx={stop.marker.x}
                        cy={stop.marker.y}
                        r={isSelected ? 6.5 : 4.5}
                        fill={stop.accent}
                        stroke="#07030F"
                        strokeWidth="2"
                        filter="url(#markerGlow)"
                        initial={{scale: 0}}
                        animate={isInView ? {scale: 1} : {scale: 0}}
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 20,
                          delay: 0.25 + idx * 0.08,
                        }}
                      />

                      {/* Pin Label (shown prominently for selected or clean abbreviated tag) */}
                      <g
                        transform={`translate(${stop.marker.x + stop.labelOffset.x}, ${
                          stop.marker.y + stop.labelOffset.y
                        })`}
                      >
                        <text
                          textAnchor={stop.labelOffset.x < 0 ? 'end' : 'start'}
                          className="font-mono text-[10.5px] font-semibold select-none pointer-events-none"
                          fill={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.72)'}
                          stroke="#07030F"
                          strokeWidth="3"
                          paintOrder="stroke"
                        >
                          {stop.name}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-2 flex items-center justify-between text-xs text-white/55">
              <span>Click any highlighted region or pin to inspect</span>
              <span className="font-mono tabular-nums text-white/75">
                {TRAVEL_STOPS.findIndex((s) => s.id === selectedStop.id) + 1} /{' '}
                {TRAVEL_STOPS.length}
              </span>
            </div>
          </motion.div>

          {/* Right Destination List + Active Spotlight */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Active Selected Stop Spotlight */}
            <motion.div
              key={selectedStop.id}
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-3xl bg-white/[0.04] border border-white/15 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/65">
                  <span>{selectedStop.kind}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedStop.region}</span>
                </div>
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full"
                  style={{backgroundColor: `${selectedStop.accent}24`}}
                >
                  <MapPin
                    className="w-4 h-4"
                    style={{color: selectedStop.accent}}
                    aria-hidden="true"
                  />
                </span>
              </div>

              <h3 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                {selectedStop.name}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                {selectedStop.note}
              </p>
            </motion.div>

            {/* All 8 Destinations Selector Grid */}
            <div className="rounded-3xl bg-[#130825]/70 border border-white/10 p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div className="text-xs font-mono uppercase tracking-widest text-white/55 mb-4">
                2026 Visited Destinations
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TRAVEL_STOPS.map((stop, idx) => {
                  const isSelected = stop.id === selectedStop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => {
                        setIsAutoTouring(false);
                        setSelectedId(stop.id);
                      }}
                      className={`group flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00] ${
                        isSelected
                          ? 'bg-white/12 border-white/30 text-white'
                          : 'bg-white/[0.025] border-white/8 text-white/75 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="font-mono tabular-nums text-[11px]"
                            style={{color: stop.accent}}
                          >
                            0{idx + 1}
                          </span>
                          <span className="font-display font-bold text-sm truncate">
                            {stop.name}
                          </span>
                        </div>
                        <div className="text-[11px] text-white/50 truncate mt-0.5">
                          {stop.region}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform group-hover:scale-125"
                        style={{
                          backgroundColor: stop.accent,
                          boxShadow: isSelected ? `0 0 12px ${stop.accent}` : 'none',
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
