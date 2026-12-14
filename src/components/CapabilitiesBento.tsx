import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '../data/agencyData';
import DataWaveCanvas from './DataWaveCanvas';

gsap.registerPlugin(ScrollTrigger);

interface CapabilitiesBentoProps {
  onSelectCapability: (title: string) => void;
}

export default function CapabilitiesBento({ onSelectCapability }: CapabilitiesBentoProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.bento-header', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.bento-card', {
        y: 34,
        scale: 0.98,
        opacity: 0,
        duration: 0.72,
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

  return (
    <section
      id="services"
      ref={sectionRef}
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 md:px-10 md:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="bento-header">
          <p className="text-xs font-medium tracking-wide text-[#52525B] uppercase">
            Capabilities & Craft
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B0B0C] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Built where product telemetry meets tactile 3D motion
          </h2>
        </div>

        <p className="bento-header max-w-md text-sm leading-relaxed text-[#52525B]">
          Every engagement pairs behavioral data analysis with real-time WebGL and engineered
          design systems.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {CAPABILITIES.map((cap, idx) => {
          const isFeatured = idx === 0;
          return (
            <article
              key={cap.id}
              className={`bento-card group flex flex-col justify-between rounded-[24px] border border-black/10 p-7 transition-colors duration-200 sm:p-8 ${
                isFeatured
                  ? 'bg-[#0B0B0D] text-white lg:col-span-2'
                  : 'bg-white text-[#0B0B0C] hover:border-black/25'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      isFeatured ? 'text-[#B8EA3B]' : 'text-[#52525B]'
                    }`}
                  >
                    {cap.index}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectCapability(cap.title)}
                    aria-label={`Inquire about ${cap.title}`}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-150 cursor-pointer ${
                      isFeatured
                        ? 'border-white/15 text-white hover:bg-white hover:text-[#0B0B0C]'
                        : 'border-black/12 text-[#0B0B0C] hover:bg-[#0B0B0C] hover:text-white'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                  {cap.title}
                </h3>

                <p
                  className={`mt-3 max-w-xl text-sm leading-relaxed ${
                    isFeatured ? 'text-neutral-300' : 'text-[#52525B]'
                  }`}
                >
                  {cap.summary}
                </p>

                {/* Clean unboxed metadata with typographic dot separators (Zero-Pill Discipline) */}
                <div
                  className={`mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium ${
                    isFeatured ? 'text-neutral-400' : 'text-[#71717A]'
                  }`}
                >
                  {cap.deliverables.map((del, dIdx) => (
                    <span key={del} className="inline-flex items-center gap-2.5">
                      <span>{del}</span>
                      {dIdx < cap.deliverables.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {isFeatured ? (
                <div className="mt-8 grid grid-cols-1 items-end gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <div className="font-display text-4xl font-bold tracking-tight text-[#65E33D] tabular-nums">
                      {cap.metric}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                      {cap.metricLabel}
                    </p>
                  </div>

                  <div className="h-44 overflow-hidden rounded-2xl border border-white/10 bg-[#070708] sm:col-span-7">
                    <DataWaveCanvas />
                  </div>
                </div>
              ) : (
                <div className="mt-8 border-t border-black/8 pt-5">
                  <div className="font-display text-3xl font-bold tracking-tight text-[#0B0B0C] tabular-nums">
                    {cap.metric}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    {cap.metricLabel}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
