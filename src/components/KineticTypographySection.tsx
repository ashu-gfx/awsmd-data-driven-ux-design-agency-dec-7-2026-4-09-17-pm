import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Bold, Code, Italic, Link2, Menu, MousePointer2, Underline } from 'lucide-react';
import { KINETIC_STATES, type KineticWordKey } from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

interface KineticTypographySectionProps {
  onSelectDiscipline?: (discipline: string) => void;
  onContactClick?: () => void;
}

export default function KineticTypographySection({
  onSelectDiscipline,
  onContactClick,
}: KineticTypographySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [designColorActive, setDesignColorActive] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLSpanElement | null>(null);
  const boundingBoxRef = useRef<HTMLSpanElement | null>(null);
  const popoverRef = useRef<HTMLSpanElement | null>(null);
  const selectionFillRef = useRef<HTMLSpanElement | null>(null);
  const toolbarRef = useRef<HTMLSpanElement | null>(null);
  const svgRingRef = useRef<SVGEllipseElement | null>(null);
  const cursorPrimaryRef = useRef<HTMLDivElement | null>(null);
  const cursorSecondaryRef = useRef<HTMLDivElement | null>(null);
  const cursorTertiaryRef = useRef<HTMLDivElement | null>(null);

  const currentState = KINETIC_STATES[activeIndex];

  // On-scroll entrance trigger + start kinetic cycle when scrolled into view
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setHasEntered(true);
      setDesignColorActive(true);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 44,
        scale: 0.975,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
          onEnter: () => setHasEntered(true),
        },
      });

      gsap.from('.kinetic-line', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-cycle matching Video 2 timing (design 2.8s -> development 2.6s -> branding 2.4s -> collaboration 2.8s)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !isAutoPlaying || !hasEntered) return;

    const durations = [2800, 2600, 2400, 2800];
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % KINETIC_STATES.length);
    }, durations[activeIndex] ?? 2600);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isAutoPlaying, hasEntered]);

  // Exact per-state GSAP choreography matching every frame of Video 2
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDesignColorActive(true);
      return;
    }

    setDesignColorActive(false);

    const ctx = gsap.context(() => {
      if (currentState.key === 'design') {
        const tl = gsap.timeline();
        if (wordRef.current) {
          tl.fromTo(
            wordRef.current,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }
          );
        }
        if (boundingBoxRef.current) {
          tl.fromTo(
            boundingBoxRef.current,
            { scale: 0.9, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.38, ease: 'back.out(1.6)' },
            '-=0.15'
          );
        }
        if (cursorPrimaryRef.current) {
          tl.fromTo(
            cursorPrimaryRef.current,
            { x: 24, y: 24, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
            '-=0.25'
          );
        }
        if (popoverRef.current) {
          tl.fromTo(
            popoverRef.current,
            { y: 8, scale: 0.92, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.35,
              ease: 'back.out(1.5)',
              onComplete: () => setDesignColorActive(true),
            },
            '+=0.15'
          );
        }
      }

      if (currentState.key === 'development') {
        const tl = gsap.timeline();
        if (wordRef.current) {
          tl.fromTo(
            wordRef.current,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.32, ease: 'power3.out' }
          );
        }
        if (selectionFillRef.current) {
          tl.fromTo(
            selectionFillRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.45, ease: 'power2.inOut', transformOrigin: 'left center' },
            '-=0.1'
          );
        }
        if (cursorPrimaryRef.current) {
          tl.fromTo(
            cursorPrimaryRef.current,
            { x: -32, y: 10, opacity: 0 },
            { x: 0, y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
            '-=0.35'
          );
        }
        if (toolbarRef.current) {
          tl.fromTo(
            toolbarRef.current,
            { y: 10, scale: 0.9, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.6)' },
            '-=0.2'
          );
        }
      }

      if (currentState.key === 'branding') {
        // Horizontal elastic stretch matching 00:06 of Video 2!
        const tl = gsap.timeline();
        if (wordRef.current) {
          tl.fromTo(
            wordRef.current,
            { scaleX: 1.58, scaleY: 0.68, opacity: 0.3 },
            {
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
              duration: 0.65,
              ease: 'elastic.out(1, 0.55)',
              clearProps: 'transform',
            }
          );
        }
        if (svgRingRef.current) {
          const len = svgRingRef.current.getTotalLength();
          gsap.set(svgRingRef.current, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(
            svgRingRef.current,
            {
              strokeDashoffset: 0,
              duration: 0.72,
              ease: 'power2.out',
            },
            '-=0.35'
          );
        }
      }

      if (currentState.key === 'collaboration') {
        const tl = gsap.timeline();
        if (wordRef.current) {
          tl.fromTo(
            wordRef.current,
            { y: 12, scale: 0.95, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.4)' }
          );
        }
        const cursors = [
          cursorPrimaryRef.current,
          cursorSecondaryRef.current,
          cursorTertiaryRef.current,
        ].filter(Boolean);
        if (cursors.length > 0) {
          tl.fromTo(
            cursors,
            { y: 18, scale: 0.75, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.45,
              stagger: 0.08,
              ease: 'back.out(1.7)',
            },
            '-=0.18'
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [currentState.key]);

  const selectWord = (key: KineticWordKey) => {
    setIsAutoPlaying(false);
    const idx = KINETIC_STATES.findIndex((s) => s.key === key);
    if (idx >= 0) setActiveIndex(idx);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 md:px-10 md:py-12"
    >
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-[28px] border border-black/8 bg-white px-6 py-10 shadow-xs sm:px-12 sm:py-14 lg:px-16 lg:py-16"
      >
        {/* Top Studio Bar matching Video 2 (Brand + Tagline left, Menu pill center, Orange CTA right) */}
        <div className="mb-14 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-[240px]">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#0B0B0C]">
              Awsmd.
            </span>
            <p className="mt-1 text-[11px] leading-snug text-[#71717A]">
              A tireless collaboration between design, data, and engineering.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAutoPlaying((p) => !p)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0C] px-4 py-1.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#27272A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Menu className="h-3.5 w-3.5" />
            <span>{isAutoPlaying ? 'Autoplay' : 'Paused'}</span>
          </button>

          <button
            type="button"
            onClick={onContactClick}
            className="rounded-lg bg-[#E84C22] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#D43D16] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get in touch
          </button>
        </div>

        {/* Giant Centered 3-Line Kinetic Statement matching Video 2 & 3 */}
        <div className="mx-auto max-w-5xl py-6 text-center">
          <h2
            className="font-display font-medium tracking-[-0.035em] text-[#A1A1AA] leading-[1.12]"
            style={{ fontSize: 'clamp(2.15rem, 5.4vw, 4.9rem)', textWrap: 'balance' }}
          >
            <span className="kinetic-line block">
              A great <span className="text-[#0B0B0C]">business</span>
            </span>

            <span className="kinetic-line mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
              <span>is the</span>
              {/* Inline live video showcase thumbnail matching Video 2 */}
              <span className="relative inline-flex h-[0.95em] w-[1.78em] items-center justify-center overflow-hidden rounded-xl border border-black/10 bg-[#0B0B0C] align-middle shadow-sm">
                <video
                  src="/assets/aistudio/Awsmd_-_a_data-driven_UX_and_design_agency_in_San_Francisco_db1c2e83.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Awsmd interactive design showcase reel"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="text-[#0B0B0C]">result</span>
              <span>of a</span>
            </span>

            <span className="kinetic-line mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
              <span className="text-[#0B0B0C]">great</span>

              {/* Dynamic Interactive Morphing Word */}
              <span className="relative inline-flex items-center justify-center px-2 py-0.5">
                {currentState.key === 'design' && (
                  <>
                    {/* Purple Figma-style selection bounding frame */}
                    <span
                      ref={boundingBoxRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-2 -inset-y-1 border-2 border-[#7C5CFF]"
                    >
                      <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#7C5CFF] bg-white" />
                      <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#7C5CFF] bg-white" />
                      <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#7C5CFF] bg-white" />
                      <span className="absolute -right-1 -bottom-1 h-2 w-2 border border-[#7C5CFF] bg-white" />
                    </span>

                    {/* Floating Color Styles Popover */}
                    <span
                      ref={popoverRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-full left-1/2 z-20 mt-3 hidden -translate-x-1/2 rounded-xl border border-black/15 bg-[#18181B] px-3.5 py-2.5 text-left text-white shadow-xl sm:block"
                    >
                      <span className="block text-[10px] font-medium tracking-wide text-neutral-400">
                        Color styles
                      </span>
                      <span className="mt-1.5 flex items-center gap-1.5">
                        <span className="h-3.5 w-3.5 rounded-full bg-white" />
                        <span className="h-3.5 w-3.5 rounded-full bg-[#38BDF8]" />
                        <span
                          className={`h-3.5 w-3.5 rounded-full bg-[#7C5CFF] transition-transform duration-200 ${
                            designColorActive ? 'scale-125 ring-2 ring-white' : ''
                          }`}
                        />
                        <span className="h-3.5 w-3.5 rounded-full bg-[#63E23B]" />
                        <span className="h-3.5 w-3.5 rounded-full bg-[#E84C22]" />
                      </span>
                    </span>

                    {/* Cristian Collaborator Cursor */}
                    <div
                      ref={cursorPrimaryRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-6 -right-16 z-20 hidden items-center gap-1 sm:flex"
                    >
                      <MousePointer2 className="h-4 w-4 fill-[#7C5CFF] text-[#7C5CFF]" />
                      <span className="rounded-md bg-[#7C5CFF] px-2 py-0.5 text-[11px] font-semibold text-white">
                        Cristian
                      </span>
                    </div>
                  </>
                )}

                {currentState.key === 'development' && (
                  <>
                    {/* Animated Blue Selection Highlight Sweep */}
                    <span
                      ref={selectionFillRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-2 -inset-y-0.5 rounded-md bg-[#2F54EB]/18"
                    />

                    {/* Floating Formatting Toolbar */}
                    <span
                      ref={toolbarRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-full left-1/2 z-20 mt-3 hidden -translate-x-1/2 items-center gap-2.5 rounded-lg border border-white/10 bg-[#18181B] px-3.5 py-2 text-neutral-200 shadow-xl sm:flex"
                    >
                      <Bold className="h-3.5 w-3.5" />
                      <Italic className="h-3.5 w-3.5" />
                      <Underline className="h-3.5 w-3.5" />
                      <Code className="h-3.5 w-3.5 text-[#60A5FA]" />
                      <Link2 className="h-3.5 w-3.5" />
                    </span>

                    {/* Sandro Collaborator Cursor */}
                    <div
                      ref={cursorPrimaryRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-7 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1 sm:flex"
                    >
                      <MousePointer2 className="h-4 w-4 fill-[#EC4899] text-[#EC4899]" />
                      <span className="rounded-md bg-[#EC4899] px-2 py-0.5 text-[11px] font-semibold text-white">
                        Sandro
                      </span>
                    </div>
                  </>
                )}

                {currentState.key === 'branding' && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 340 120"
                    className="pointer-events-none absolute -inset-x-6 -inset-y-3 h-[calc(100%+24px)] w-[calc(100%+48px)] overflow-visible"
                    fill="none"
                  >
                    <ellipse
                      ref={svgRingRef}
                      cx="170"
                      cy="60"
                      rx="156"
                      ry="46"
                      transform="rotate(-2 170 60)"
                      stroke="#FACC15"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                {currentState.key === 'collaboration' && (
                  <>
                    <div
                      ref={cursorPrimaryRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-7 left-2 z-20 hidden items-center gap-1 sm:flex"
                    >
                      <MousePointer2 className="h-4 w-4 fill-[#7C5CFF] text-[#7C5CFF]" />
                      <span className="rounded-md bg-[#7C5CFF] px-2 py-0.5 text-[11px] font-semibold text-white">
                        Cristian
                      </span>
                    </div>
                    <div
                      ref={cursorSecondaryRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-8 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1 sm:flex"
                    >
                      <MousePointer2 className="h-4 w-4 fill-[#EC4899] text-[#EC4899]" />
                      <span className="rounded-md bg-[#EC4899] px-2 py-0.5 text-[11px] font-semibold text-white">
                        Sandro
                      </span>
                    </div>
                    <div
                      ref={cursorTertiaryRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-6 right-2 z-20 hidden items-center gap-1 sm:flex"
                    >
                      <MousePointer2 className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                      <span className="rounded-md bg-[#F59E0B] px-2 py-0.5 text-[11px] font-semibold text-[#0B0B0C]">
                        Inès
                      </span>
                    </div>
                  </>
                )}

                <span
                  ref={wordRef}
                  className="relative z-10 inline-block font-semibold transition-colors duration-300"
                  style={{
                    color:
                      currentState.key === 'design'
                        ? designColorActive
                          ? '#7C5CFF'
                          : '#0B0B0C'
                        : currentState.key === 'branding'
                          ? '#0B0B0C'
                          : currentState.accentHex,
                  }}
                >
                  {currentState.word}
                </span>
              </span>
            </span>
          </h2>

          {/* Active discipline description */}
          <p className="mx-auto mt-16 max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-base">
            {currentState.description}
          </p>
        </div>

        {/* Bottom 3+1 Discipline Trigger Row matching Video 2 */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-8 border-t border-black/8 pt-8 sm:gap-14">
          {KINETIC_STATES.map((state) => {
            const isActive = state.key === currentState.key;
            return (
              <button
                key={state.key}
                type="button"
                onClick={() => {
                  selectWord(state.key);
                  onSelectDiscipline?.(state.pillLabel);
                }}
                className={`group inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#0B0B0C] font-semibold' : 'text-[#71717A] hover:text-[#0B0B0C]'
                }`}
              >
                <span
                  className={`border-b pb-0.5 transition-colors ${
                    isActive ? 'border-[#0B0B0C]' : 'border-transparent group-hover:border-black/40'
                  }`}
                >
                  {state.pillLabel}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
