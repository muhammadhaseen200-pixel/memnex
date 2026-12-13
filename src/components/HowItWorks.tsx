import { useState } from 'react';
import { PROCESS_STAGES } from '../data/memnexData';

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = PROCESS_STAGES[activeIndex];

  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-28 border-b border-white/[0.06] bg-[#080A0E]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#93C5FD] mb-3">
            How MEMNEX Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.15]">
            FROM EVERYDAY CONVERSATIONS TO SEARCHABLE MEMORIES.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            A five-stage pipeline turns intentionally recorded speech into
            structured personal knowledge you can question naturally.
          </p>
        </div>

        {/* Desktop Horizontal Process Diagram */}
        <div className="hidden lg:block mt-14">
          <div className="relative">
            {/* Hairline Horizontal Connector */}
            <div
              aria-hidden="true"
              className="absolute top-7 left-10 right-10 h-px bg-white/[0.1]"
            />

            <div className="grid grid-cols-5 gap-4 relative">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group text-left rounded-xl p-5 border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                      isActive
                        ? 'bg-[#10141D] border-[#3B82F6]/50'
                        : 'bg-[#0B0D12] border-white/[0.08] hover:border-white/[0.18]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg font-mono text-xs tabular-nums border transition-colors ${
                          isActive
                            ? 'bg-[#3B82F6]/15 border-[#3B82F6]/50 text-[#93C5FD]'
                            : 'bg-[#060709] border-white/[0.1] text-[#9CA3AF] group-hover:text-white'
                        }`}
                      >
                        {stage.step}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-medium text-[#F4F6FA]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {stage.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Focus Bar */}
          <div className="mt-6 rounded-xl bg-[#0B0D12] border border-white/[0.08] px-6 py-4 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tabular-nums text-[#60A5FA]">
                Stage {activeStage.step}
              </span>
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
              <span className="text-sm font-medium text-[#F4F6FA]">
                {activeStage.title}
              </span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span className="text-sm text-[#9CA3AF]">
                {activeStage.detail}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? PROCESS_STAGES.length - 1 : prev - 1
                  )
                }
                className="px-3 py-1.5 text-xs font-medium text-[#D1D5DB] hover:text-white rounded-md border border-white/[0.1] hover:bg-white/[0.05] transition-colors whitespace-nowrap"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === PROCESS_STAGES.length - 1 ? 0 : prev + 1
                  )
                }
                className="px-3 py-1.5 text-xs font-medium text-[#060709] bg-[#F4F6FA] hover:bg-white rounded-md transition-colors whitespace-nowrap"
              >
                Next Stage
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden mt-12 relative pl-6 border-l border-white/[0.12] space-y-6">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="relative rounded-xl bg-[#0B0D12] border border-white/[0.08] p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-7 w-2.5 h-2.5 rounded-full bg-[#3B82F6] ring-4 ring-[#080A0E]"
              />
              <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums text-[#60A5FA]">
                <span>{stage.step}</span>
                <span aria-hidden="true" className="text-white/25">
                  —
                </span>
                <span className="font-sans font-semibold tracking-wide text-[#93C5FD]">
                  {stage.title}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                {stage.description}
              </p>
              <p className="mt-2 text-xs text-[#9CA3AF]">{stage.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
