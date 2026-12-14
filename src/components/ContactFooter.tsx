import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ContactFooterProps {
  selectedScope: string;
  onNavigate: (id: string) => void;
}

const SCOPES = ['UI/UX Design', '3D & WebGL', 'AI Automation', 'Branding'];

export default function ContactFooter({ selectedScope, onNavigate }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(selectedScope || 'UI/UX Design');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedScope) {
      setScope(selectedScope);
      setSubmitted(false);
    }
  }, [selectedScope]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (trimmedBrief.length < 10) {
      setError('Please share a brief note about your timeline or goals (at least 10 characters).');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-8 md:px-10 md:pt-12">
      {/* Lead Capture Panel */}
      <div className="overflow-hidden rounded-[28px] bg-[#0B0B0D] p-7 text-white sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#B8EA3B] uppercase">
                San Francisco · Global Remote
              </p>
              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Bring your next product to real life
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-300">
                Tell us what you are building. Our San Francisco design and engineering partners
                reply within one business day with a clear scope and timeline.
              </p>
            </div>

            <div className="mt-8 space-y-2 border-t border-white/10 pt-6 text-sm text-neutral-300">
              <p className="font-medium text-white">548 Market St, San Francisco, CA</p>
              <p>hello@awsmd.studio</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col justify-center rounded-2xl border border-white/12 bg-white/5 p-8">
                <div className="flex items-center gap-3 text-[#65E33D]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <span className="font-display text-xl font-bold text-white">
                    Inquiry received
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  Thank you, {name}. We have logged your brief for{' '}
                  <span className="font-semibold text-white">{scope}</span> and will reach out to{' '}
                  <span className="font-semibold text-white">{email}</span> within one business day.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setBrief('');
                    }}
                    className="rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    Send another brief
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-2xl border border-white/10 bg-[#121316] p-6 sm:p-8"
              >
                <div>
                  <span className="block text-xs font-medium text-neutral-300">
                    Primary focus
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SCOPES.map((item) => {
                      const active = scope === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setScope(item)}
                          className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#65E33D] text-[#0B0B0C] font-semibold'
                              : 'border border-white/12 bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Vance"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#65E33D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-neutral-300"
                    >
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@company.com"
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#65E33D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-medium text-neutral-300"
                  >
                    Project brief
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your product goals, target launch window, or key UX challenges."
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-[#65E33D] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#F97316]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-neutral-400">
                    NDA available on request before discovery.
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#65E33D] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Schedule Discovery Call</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Quiet Editorial Footer */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6 text-xs text-[#52525B]">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-[#0B0B0C]">Awsmd</span>
          <span aria-hidden="true">·</span>
          <span>Data-Driven UX & Design Agency, San Francisco</span>
        </div>

        <nav aria-label="Footer navigation" className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('top')}
            className="hover:text-[#0B0B0C] cursor-pointer"
          >
            Top
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-[#0B0B0C] cursor-pointer"
          >
            Studio
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="hover:text-[#0B0B0C] cursor-pointer"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="hover:text-[#0B0B0C] cursor-pointer"
          >
            Projects
          </button>
        </nav>

        <span>© 2026 Awsmd Studio</span>
      </div>
    </footer>
  );
}
