import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const WAVE_BARS = [
  { height: 22, delay: 0.0 },
  { height: 42, delay: 0.15 },
  { height: 28, delay: 0.3 },
  { height: 64, delay: 0.45 },
  { height: 48, delay: 0.6 },
  { height: 82, delay: 0.75 },
  { height: 56, delay: 0.9 },
  { height: 96, delay: 1.05 },
  { height: 70, delay: 1.2 },
  { height: 108, delay: 1.35 },
  { height: 78, delay: 1.5 },
  { height: 118, delay: 1.65 },
  { height: 84, delay: 1.8 },
  { height: 98, delay: 1.95 },
  { height: 66, delay: 2.1 },
  { height: 90, delay: 2.25 },
  { height: 58, delay: 2.4 },
  { height: 76, delay: 2.55 },
  { height: 44, delay: 2.7 },
  { height: 54, delay: 2.85 },
  { height: 32, delay: 3.0 },
  { height: 46, delay: 3.15 },
  { height: 24, delay: 3.3 },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[88vh] flex items-center pt-28 pb-20 overflow-hidden border-b border-white/[0.06]"
    >
      {/* Subtle dark atmospheric illumination (no physical device) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-memnex-aura absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.16),rgba(59,130,246,0.03)_55%,transparent_75%)] blur-2xl" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Primary Typographic Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-[#93C5FD] mb-5">
              Personal Memory Assistant Concept
            </p>

            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F8FAFC] max-w-2xl">
              YOUR LIFE. REMEMBERED.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#A1A7B3] max-w-xl">
              Meet MEMNEX. An AI-powered personal memory assistant designed to
              make everyday information searchable, accessible and easier to
              remember.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#060709] bg-[#F4F6FA] hover:bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                Explore MEMNEX
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#applications"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#E5E7EB] bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                Discover Applications
              </a>
            </div>
          </motion.div>

          {/* Abstract Acoustic Sound-Wave Visual (Zero hardware depiction) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-[#0B0D12] border border-white/[0.08] p-7 sm:p-9 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.12),transparent_68%)]"
              />

              {/* Subtle concentric acoustic rings + live sound-wave equalizer */}
              <div className="relative flex flex-col items-center justify-center py-8">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 180"
                  className="w-full max-w-[320px] h-auto overflow-visible"
                >
                  <defs>
                    <linearGradient id="waveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(148,163,184,0.15)" />
                      <stop offset="50%" stopColor="rgba(96,165,250,0.8)" />
                      <stop offset="100%" stopColor="rgba(148,163,184,0.15)" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 10 90 Q 50 40, 90 90 T 170 90 T 250 90 T 310 90"
                    fill="none"
                    stroke="url(#waveStroke)"
                    strokeWidth="1.25"
                    opacity="0.55"
                  />
                  <path
                    d="M 10 90 Q 60 138, 110 90 T 210 90 T 310 90"
                    fill="none"
                    stroke="url(#waveStroke)"
                    strokeWidth="1"
                    opacity="0.35"
                  />
                </svg>

                <div
                  aria-hidden="true"
                  className="mt-2 flex items-center justify-center gap-1.5 h-32"
                >
                  {WAVE_BARS.map((bar, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: `${bar.height}px`,
                        animationDelay: `${bar.delay}s`,
                      }}
                      className={`w-[3px] rounded-full animate-memnex-wave ${
                        idx >= 7 && idx <= 15
                          ? 'bg-gradient-to-t from-[#2563EB]/70 via-[#60A5FA] to-[#E2E8F0]'
                          : 'bg-gradient-to-t from-white/15 to-white/45'
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-8 w-full pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#9CA3AF]">
                  <span>Spoken context</span>
                  <span aria-hidden="true">·</span>
                  <span>Structured transcript</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#93C5FD]">Instant recall</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
