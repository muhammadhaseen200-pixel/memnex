import { ArrowUpRight } from 'lucide-react';

export default function FinalSection() {
  return (
    <>
      <section className="relative py-28 sm:py-36 bg-[#080A0E] overflow-hidden border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12),transparent_65%)]"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.08]">
            REMEMBER MORE. SEARCH LESS.
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
            MEMNEX is an exploration of how artificial intelligence can transform
            everyday information into accessible personal knowledge.
          </p>
          <div className="mt-9 flex justify-center">
            <a
              href="#technology"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#060709] bg-[#F4F6FA] hover:bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Explore the Technology
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#060709] py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              className="font-display text-base font-semibold tracking-[0.14em] text-[#F4F6FA]"
            >
              MEMNEX
            </a>
            <p className="mt-2 text-xs text-[#6B7280] max-w-md">
              Wearable AI-powered personal memory assistant concept. Not a
              medical or clinical diagnostic device.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#9CA3AF]"
          >
            <a href="#problem" className="hover:text-[#F4F6FA] transition-colors">
              The Problem
            </a>
            <a href="#how-it-works" className="hover:text-[#F4F6FA] transition-colors">
              How It Works
            </a>
            <a href="#applications" className="hover:text-[#F4F6FA] transition-colors">
              Applications
            </a>
            <a href="#technology" className="hover:text-[#F4F6FA] transition-colors">
              Technology
            </a>
            <a href="#demo" className="hover:text-[#F4F6FA] transition-colors">
              Demonstration
            </a>
            <a href="#privacy" className="hover:text-[#F4F6FA] transition-colors">
              Privacy
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
