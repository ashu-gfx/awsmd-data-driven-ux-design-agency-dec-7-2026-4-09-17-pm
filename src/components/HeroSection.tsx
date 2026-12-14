import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownLeft } from 'lucide-react';
import ParticleHeadScene from './ParticleHeadScene';
import { HEAD_MODES, type HeadMode } from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onStartProject?: () => void;
  onExploreWork: () => void;
}

export default function HeroSection({ onExploreWork }: HeroSectionProps) {
  const [activeMode, setActiveMode] = useState<HeadMode>('all');
  const [displayCount, setDisplayCount] = useState('70k');
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const starburstRef = useRef<SVGSVGElement | null>(null);
  const counterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeMode === 'ml') {
      setDisplayCount('3.4x');
    } else {
      setDisplayCount('70k');
    }
  }, [activeMode]);

  // Exact on-render GSAP entrance + scroll-linked starburst choreography
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-title-line', {
        yPercent: 105,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        clearProps: 'transform,opacity',
      })
        .from(
          stageRef.current,
          {
            scale: 0.985,
            y: 16,
            opacity: 0,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .from(
          '.hero-overlay-item',
          {
            y: 12,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.hero-notch',
          {
            x: 20,
            opacity: 0,
            duration: 0.65,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );

      const counterObj = { val: 0 };
      gsap.to(counterObj, {
        val: 70,
        duration: 1.6,
        delay: 0.35,
        ease: 'power2.out',
        onUpdate: () => {
          if (counterRef.current && activeMode !== 'ml') {
            counterRef.current.textContent = `${Math.round(counterObj.val)}k`;
          }
        },
      });

      if (starburstRef.current) {
        gsap.to(starburstRef.current, {
          rotation: 360,
          duration: 18,
          repeat: -1,
          ease: 'none',
        });
      }

      if (stageRef.current) {
        gsap.to(stageRef.current, {
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const subCaption =
    activeMode === 'ml'
      ? 'Faster content synthesis'
      : activeMode === 'experience'
        ? 'Interactive UX shipped'
        : 'Major online retailers';

  return (
    <section
      id="top"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] px-4 pt-5 pb-10 sm:px-8 md:px-10 md:pt-7 md:pb-14"
    >
      {/* Line 1 Headline spanning cleanly across the top matching reference image */}
      <h1 className="font-display tracking-[-0.025em] text-[#0A0A0A] uppercase">
        <span className="block overflow-hidden">
          <span
            className="hero-title-line block font-normal leading-[1.06]"
            style={{ fontSize: 'clamp(1.9rem, 4.35vw, 3.85rem)' }}
          >
            : // BRINGING DATA TO REAL LIFE
          </span>
        </span>
      </h1>

      {/* Mobile AI-DRIVEN line (hidden on md+ where it sits in the stepped top-left cutout) */}
      <div className="mt-1 mb-3 block overflow-hidden md:hidden">
        <span className="hero-title-line block font-display text-3xl font-normal tracking-[-0.025em] text-[#0A0A0A] uppercase">
          AI-DRIVEN
        </span>
      </div>

      {/* Main Dark Obsidian 3D Stage WITH Top-Left & Two-Step Bottom-Right Architectural Cutouts */}
      <div
        ref={stageRef}
        className="relative mt-2 overflow-hidden rounded-[28px] bg-[#050506] text-white"
      >
        <div className="relative h-[500px] w-full sm:h-[580px] lg:h-[630px]">
          {/* Live Three.js 3D Sphere-Packed Head Sculpture */}
          <div className="absolute inset-0">
            <ParticleHeadScene mode={activeMode} />
          </div>

          {/* Subtle edge scrim for WCAG AA contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050506]/70 via-transparent to-[#050506]/55"
          />

          {/* TOP-LEFT CUTOUT NOTCH housing "AI-DRIVEN" (Exact Reference Geometry) */}
          <div className="hidden md:flex absolute top-0 left-0 z-20 items-start bg-[#ECECEC] rounded-br-[28px] pt-0.5 pr-8 pb-3">
            <span
              className="hero-title-line block font-display font-normal tracking-[-0.025em] text-[#0A0A0A] uppercase leading-[1.0]"
              style={{ fontSize: 'clamp(2.2rem, 4.35vw, 3.85rem)' }}
            >
              AI-DRIVEN
            </span>

            {/* Concave fillet on the right edge along top */}
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              className="pointer-events-none absolute top-0 left-full h-7 w-7 text-[#ECECEC]"
              fill="currentColor"
            >
              <path d="M0 0h28C12.536 0 0 12.536 0 28V0z" />
            </svg>

            {/* Concave fillet on the bottom edge along left */}
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              className="pointer-events-none absolute top-full left-0 h-7 w-7 text-[#ECECEC]"
              fill="currentColor"
            >
              <path d="M0 0h28C12.536 0 0 12.536 0 28V0z" />
            </svg>
          </div>

          {/* Mid-left Editorial Copy + Circular Monochrome Portrait Badge */}
          <div className="hero-overlay-item pointer-events-none absolute top-[22%] left-6 z-10 max-w-[190px] sm:left-10 md:top-[24%]">
            <p className="text-[9.5px] leading-[1.35] font-medium tracking-wider text-neutral-300 uppercase">
              We aim to provide
              <span className="block">tools that enhance</span>
            </p>
            <p className="mt-2.5 text-[10px] font-semibold tracking-widest text-white uppercase">
              Productivity
            </p>

            {/* Monochrome circular founder/studio portrait badge */}
            <div className="mt-3 inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-[#1B1C20]">
              <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
                <rect width="32" height="32" fill="#E4E4E7" />
                <circle cx="16" cy="12" r="5.5" fill="#18181B" />
                <path d="M6 31c0-6 4.5-10 10-10s10 4 10 10" fill="#18181B" />
              </svg>
            </div>
          </div>

          {/* Bottom-left Circle Arrow Button + "Dynamic group of experts / We are at the forefront of AI innovation" */}
          <div className="hero-overlay-item absolute bottom-7 left-6 z-10 flex items-center gap-4 sm:left-10">
            <button
              type="button"
              onClick={onExploreWork}
              aria-label="Scroll to projects and studio details"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/45 text-white transition-colors duration-150 hover:border-white hover:bg-white hover:text-[#050506] cursor-pointer"
            >
              <ArrowDownLeft className="h-4 w-4" />
            </button>
            <div className="pointer-events-none">
              <p className="text-[10px] font-medium text-neutral-400">Dynamic group of experts</p>
              <p className="mt-0.5 text-[13px] leading-snug font-normal text-white">
                We are at the forefront
                <span className="block">of AI innovation</span>
              </p>
            </div>
          </div>

          {/* Top-right Metric Overlay ("70k / Major online retailers") */}
          <div className="hero-overlay-item pointer-events-none absolute top-7 right-6 z-10 text-right sm:top-9 sm:right-10">
            <div
              ref={counterRef}
              data-mode={activeMode}
              className="font-display text-4xl font-normal tracking-tight text-white tabular-nums sm:text-[52px] sm:leading-none"
            >
              {displayCount}
            </div>
            <div className="mt-2 flex items-start justify-end gap-2 text-right text-[10px] leading-tight text-neutral-300">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-white/40"
              >
                <span className="h-1 w-1 rounded-full bg-white" />
              </span>
              <span className="max-w-[90px]">{subCaption}</span>
            </div>
          </div>

          {/* Interactive Discipline Mode Pills sitting cleanly above the bottom-right staircase */}
          <div className="hero-overlay-item absolute right-6 bottom-6 z-10 flex flex-wrap items-center gap-2 md:right-10 md:bottom-[142px]">
            {HEAD_MODES.filter((m) => m.id !== 'all').map((m) => {
              const isActive = activeMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMode(m.id)}
                  className={`rounded-full border px-3.5 py-1 text-[10.5px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#63E23B] bg-[#63E23B] text-[#050506] font-semibold'
                      : 'border-white/40 bg-transparent text-neutral-200 hover:border-white/75 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setActiveMode('all')}
              className={`px-2 py-1 text-[10.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'all' ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              v1.1
            </button>
          </div>

          {/* TWO-STEP BOTTOM-RIGHT STAIRCASE CUTOUT ("AUTOMATE" / "YOUR CONTENT ✺") */}
          <div className="hero-notch hidden md:block pointer-events-none absolute right-0 bottom-0 z-20">
            {/* Upper Step: AUTOMATE */}
            <div className="relative ml-auto w-[270px] rounded-tl-[28px] bg-[#ECECEC] pt-3.5 pr-3 pb-1 pl-8 text-right">
              {/* Top-right concave fillet */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="absolute -top-7 right-0 h-7 w-7 text-[#ECECEC]"
                fill="currentColor"
              >
                <path d="M28 0v28H0C15.464 28 28 15.464 28 0z" />
              </svg>
              {/* Left step-junction concave fillet */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="absolute bottom-0 -left-7 h-7 w-7 text-[#ECECEC]"
                fill="currentColor"
              >
                <path d="M28 0v28H0C15.464 28 28 15.464 28 0z" />
              </svg>

              <span className="block font-display text-[36px] leading-[0.95] font-normal tracking-[-0.025em] text-[#0A0A0A] uppercase">
                AUTOMATE
              </span>
            </div>

            {/* Lower Step: YOUR CONTENT + 16-ray Starburst */}
            <div className="relative flex w-[455px] items-center justify-end gap-3.5 rounded-tl-[28px] bg-[#ECECEC] pt-2.5 pr-2 pb-1 pl-8">
              {/* Left bottom concave fillet */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="absolute bottom-0 -left-7 h-7 w-7 text-[#ECECEC]"
                fill="currentColor"
              >
                <path d="M28 0v28H0C15.464 28 28 15.464 28 0z" />
              </svg>

              <span className="font-display text-[36px] leading-[0.95] font-normal tracking-[-0.025em] text-[#0A0A0A] uppercase whitespace-nowrap">
                YOUR CONTENT
              </span>

              <svg
                ref={starburstRef}
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="h-10 w-10 shrink-0 text-[#0A0A0A]"
                fill="currentColor"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <polygon
                    key={i}
                    points="32,2 34.4,23 32,27 29.6,23"
                    transform={`rotate(${i * 22.5} 32 32)`}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile fallback for Automate Your Content */}
      <div className="mt-4 flex items-center justify-between gap-4 md:hidden">
        <span className="font-display text-xl font-medium tracking-tight text-[#0A0A0A] uppercase">
          AUTOMATE YOUR CONTENT
        </span>
      </div>
    </section>
  );
}
