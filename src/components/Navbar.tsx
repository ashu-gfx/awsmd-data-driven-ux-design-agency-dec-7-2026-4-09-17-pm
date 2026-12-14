import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'top', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'services', label: 'SERVICES' },
  { id: 'work', label: 'PROJECT' },
];

export default function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#ECECEC]/95">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 md:px-10">
        {/* Left: Geometric Hexagon Emblem + Micro Editorial Callouts */}
        <div className="flex items-center gap-6 lg:gap-10">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('top');
            }}
            aria-label="Awsmd Home"
            className="inline-flex items-center gap-2.5 text-[#0A0A0A] shrink-0"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="h-8 w-8 text-[#0A0A0A]"
              fill="currentColor"
            >
              <path d="M18 2.5 31.4 10.2v7.2l-5.2-3V13.2L18 8.5l-8.2 4.7v2.9l-5.2 3V10.2L18 2.5z" />
              <path d="M4.6 18.7 9.8 15.7v6.9l8.2 4.7 3.3-1.9 5.2 3-8.5 4.9L4.6 25.8v-7.1z" />
              <path d="M31.4 18.7v7.1l-8.3 4.8-5.2-3 8.3-4.8v-7.1l5.2 3z" />
            </svg>
          </a>

          <div className="hidden lg:flex items-center gap-8 text-[9.5px] leading-[1.2] font-medium tracking-wider text-[#27272A] uppercase">
            <div>
              <span className="block">Enhance</span>
              <span className="block">User</span>
              <span className="block">Experiences</span>
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('work')}
              className="flex items-start gap-1 text-left transition-opacity hover:opacity-70 cursor-pointer"
            >
              <div>
                <span className="block">Complex</span>
                <span className="block">Challenges</span>
              </div>
              <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0" />
            </button>
          </div>
        </div>

        {/* Right: 5 Individual Capsule Pills matching Reference Image */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1.5 shrink-0"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`inline-flex h-8 min-w-[96px] items-center justify-center rounded-full border px-4 text-[10px] font-medium tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                    : 'border-[#0A0A0A]/45 bg-transparent text-[#0A0A0A] hover:bg-black/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="inline-flex h-8 items-center gap-2 rounded-full border border-[#0A0A0A]/45 bg-transparent pr-1.5 pl-4 text-[10px] font-medium tracking-wider text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-white group whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>SUBSCRIBE</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0A0A] text-white transition-colors group-hover:bg-white group-hover:text-[#0A0A0A]">
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-black/15 text-[#0A0A0A] md:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-black/10 bg-[#ECECEC] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="py-2 text-xs font-semibold tracking-wider text-[#0A0A0A] uppercase"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold tracking-wider text-white uppercase cursor-pointer"
            >
              <span>SUBSCRIBE</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
