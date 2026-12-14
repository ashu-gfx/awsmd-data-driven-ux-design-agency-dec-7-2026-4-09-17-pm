import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudyItem } from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudiesSectionProps {
  onRequestSimilar: (projectContext: string) => void;
}

function CaseArtwork({ item }: { item: CaseStudyItem }) {
  if (item.patternType === 'waveform') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#090A0C] p-5">
        <svg viewBox="0 0 360 140" className="h-full w-full" fill="none" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => {
            const x = 14 + i * 14.5;
            const h = 24 + Math.abs(Math.sin(i * 0.55)) * 84;
            const y = (140 - h) / 2;
            const color = i > 14 ? '#F5C32E' : i > 8 ? '#65E33D' : '#2E323A';
            return (
              <rect
                key={i}
                className="case-wave-bar"
                x={x}
                y={y}
                width="7"
                height={h}
                rx="3.5"
                fill={color}
                opacity={i > 8 ? 0.95 : 0.75}
              />
            );
          })}
        </svg>
      </div>
    );
  }

  if (item.patternType === 'grid') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#090A0C] p-5">
        <svg viewBox="0 0 360 140" className="h-full w-full" fill="none" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 14 }).map((__, col) => {
              const active = (row + col) % 5 === 0 || (col > 7 && row < 4);
              return (
                <circle
                  key={`${row}-${col}`}
                  className="case-grid-dot"
                  cx={22 + col * 24}
                  cy={18 + row * 21}
                  r={active ? 5.5 : 3.2}
                  fill={active ? '#8B5CF6' : '#27272A'}
                  opacity={active ? 0.95 : 0.65}
                />
              );
            })
          )}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#090A0C] p-5">
      <svg viewBox="0 0 360 140" className="h-full w-full" fill="none" aria-hidden="true">
        <circle cx="180" cy="70" r="56" stroke="#27272A" strokeWidth="1.5" />
        <circle
          className="case-orbit-ring"
          cx="180"
          cy="70"
          r="38"
          stroke="#E84C22"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <circle cx="180" cy="70" r="18" fill="#E84C22" />
        <circle cx="236" cy="70" r="5" fill="#F5C32E" />
        <circle cx="142" cy="70" r="4.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export default function CaseStudiesSection({ onRequestSimilar }: CaseStudiesSectionProps) {
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.case-card', {
        y: 32,
        scale: 0.98,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.case-wave-bar', {
        scaleY: 0.15,
        transformOrigin: 'center center',
        duration: 0.7,
        stagger: 0.02,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.case-grid-dot', {
        scale: 0,
        transformOrigin: 'center center',
        duration: 0.45,
        stagger: { amount: 0.55, from: 'random' },
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.to('.case-orbit-ring', {
        rotation: 360,
        transformOrigin: '180px 70px',
        duration: 24,
        repeat: -1,
        ease: 'none',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCase]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 md:px-10 md:py-16"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-black/10 pt-12">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#52525B] uppercase">
            Verified Impact
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B0B0C] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Selected client outcomes
          </h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
          Measurable product growth achieved through spatial interfaces, data visualization, and
          production engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {CASE_STUDIES.map((item) => (
          <article
            key={item.id}
            className="case-card flex flex-col justify-between rounded-[24px] border border-black/10 bg-white p-6 transition-colors duration-200 hover:border-black/25"
          >
            <div>
              <CaseArtwork item={item} />

              {/* Unboxed typographic metadata (Zero-Pill) */}
              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#52525B]">
                <span className="text-[#0B0B0C] font-semibold">{item.client}</span>
                <span aria-hidden="true">·</span>
                <span>{item.sector}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{item.year}</span>
              </div>

              <h3 className="mt-2.5 font-display text-xl leading-snug font-bold tracking-tight text-[#0B0B0C]">
                {item.headline}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">{item.summary}</p>
            </div>

            <div className="mt-6 flex items-end justify-between gap-4 border-t border-black/8 pt-5">
              <div>
                <div className="font-display text-3xl font-bold tracking-tight text-[#0B0B0C] tabular-nums">
                  {item.metricValue}
                </div>
                <div className="mt-0.5 text-xs text-[#52525B]">{item.metricContext}</div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCase(item)}
                className="inline-flex items-center gap-1 rounded-lg border border-black/12 px-3.5 py-2 text-xs font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#0B0B0C] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Read study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Case Study Detail Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="w-full max-w-2xl rounded-[24px] border border-black/10 bg-white p-7 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#52525B]">
                  <span className="font-semibold text-[#0B0B0C]">{selectedCase.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedCase.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedCase.year}</span>
                </div>
                <h3
                  id="case-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B0B0C]"
                >
                  {selectedCase.headline}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case study details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-black/10 text-[#0B0B0C] hover:bg-black/5 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-[#0B0B0D] p-5 text-white">
              <div className="font-display text-3xl font-bold text-[#65E33D] tabular-nums">
                {selectedCase.metricValue}
              </div>
              <div className="mt-1 text-xs text-neutral-300">{selectedCase.metricContext}</div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#3F3F46]">
              <div>
                <h4 className="font-display font-semibold text-[#0B0B0C]">The Challenge</h4>
                <p className="mt-1">{selectedCase.challenge}</p>
              </div>

              <div>
                <h4 className="font-display font-semibold text-[#0B0B0C]">Our Approach</h4>
                <p className="mt-1">{selectedCase.solution}</p>
              </div>

              <div>
                <h4 className="font-display font-semibold text-[#0B0B0C]">Deliverables</h4>
                <p className="mt-1 text-xs font-medium text-[#52525B]">
                  {selectedCase.deliverables.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-black/10 pt-5">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="rounded-lg border border-black/12 px-4 py-2 text-xs font-semibold text-[#0B0B0C] hover:bg-black/5 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const ctxTitle = selectedCase.client;
                  setSelectedCase(null);
                  onRequestSimilar(ctxTitle);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0B0C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] cursor-pointer"
              >
                <span>Start a similar project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
