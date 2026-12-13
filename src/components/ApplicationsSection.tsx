import { useState } from 'react';
import { AudioLines, BookOpen, MessageSquareQuote, ShieldAlert } from 'lucide-react';
import {
  APPLICATIONS,
  type ApplicationCategory,
  type ApplicationItem,
} from '../data/memnexData';

const FILTER_TABS: { id: ApplicationCategory; label: string }[] = [
  { id: 'all', label: 'All Applications' },
  { id: 'learning', label: 'Learning & Research' },
  { id: 'work', label: 'Work & Industry' },
  { id: 'care', label: 'Care & Family' },
];

function ApplicationVisual({ item }: { item: ApplicationItem }) {
  const [imgError, setImgError] = useState(false);

  if (item.image && !imgError) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F131B]">
        <img
          src={item.image}
          alt={item.imageAlt ?? item.audience}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/25 to-transparent"
        />
      </div>
    );
  }

  // Bespoke editorial acoustic & archival visual for applications without photography slots
  const isJournalist = item.id === 'journalists';

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#0F141F] via-[#0B0D12] to-[#08090D] p-6 flex flex-col justify-between border-b border-white/[0.06]">
      <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
        <span className="font-mono tabular-nums text-[#60A5FA]">
          {isJournalist ? 'Interview Archive' : 'Family Memory Log'}
        </span>
        {isJournalist ? (
          <BookOpen className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
        ) : (
          <AudioLines className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
        )}
      </div>

      {/* Inline acoustic waveform art */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 90"
        className="w-full h-20 my-auto"
      >
        <defs>
          <linearGradient id={`grad-${item.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(148,163,184,0.2)" />
            <stop offset="50%" stopColor="rgba(96,165,250,0.85)" />
            <stop offset="100%" stopColor="rgba(148,163,184,0.2)" />
          </linearGradient>
        </defs>
        {Array.from({ length: 36 }).map((_, i) => {
          const x = 10 + i * 8.5;
          const amplitude = isJournalist
            ? 14 + Math.sin(i * 0.55) * 18 + Math.cos(i * 1.2) * 10
            : 16 + Math.cos(i * 0.45) * 16 + Math.sin(i * 0.9) * 10;
          const h = Math.max(8, Math.abs(amplitude));
          const y = 45 - h / 2;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width="3"
              height={h}
              rx="1.5"
              fill={`url(#grad-${item.id})`}
              opacity={i > 10 && i < 26 ? 0.9 : 0.4}
            />
          );
        })}
      </svg>

      <div className="text-xs text-[#9CA3AF] leading-relaxed">
        {isJournalist
          ? 'Search hours of recorded interviews by topic, phrase, or speaker context.'
          : 'Preserve meaningful household reminders, schedules, and everyday plans.'}
      </div>
    </div>
  );
}

export default function ApplicationsSection() {
  const [filter, setFilter] = useState<ApplicationCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleApplications =
    filter === 'all'
      ? APPLICATIONS
      : APPLICATIONS.filter((item) => item.category === filter);

  return (
    <section
      id="applications"
      className="py-24 sm:py-28 border-b border-white/[0.06] bg-[#060709]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#93C5FD] mb-3">
              Applications
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.15]">
              ONE TECHNOLOGY. COUNTLESS POSSIBILITIES.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
              Designed around real human moments where remembering spoken
              details makes learning, working, and caring for one another
              easier.
            </p>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter applications by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0B0D12] border border-white/[0.08] self-start"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                    active
                      ? 'bg-[#F4F6FA] text-[#060709]'
                      : 'text-[#9CA3AF] hover:text-[#F4F6FA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Applications Grid */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleApplications.map((item) => {
            const isDementia = item.id === 'dementia';
            const isExpanded = expandedId === item.id;

            return (
              <article
                key={item.id}
                className={`group rounded-2xl bg-[#0B0D12] border border-white/[0.08] hover:border-white/[0.18] overflow-hidden flex flex-col transition-colors duration-200 ${
                  item.featured && filter === 'all' && item.id === 'dementia'
                    ? 'md:col-span-2 lg:col-span-1'
                    : ''
                }`}
              >
                <ApplicationVisual item={item} />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                      <span className="font-mono tabular-nums text-[#60A5FA]">
                        {item.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#D1D5DB]">
                        {item.audience}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-medium text-[#F8FAFC] leading-snug">
                      {item.headline}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-4">
                    {item.exampleQuery && (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : item.id)
                          }
                          className="w-full text-left group/query focus-visible:outline-2 focus-visible:outline-[#3B82F6] rounded-lg"
                        >
                          <div className="flex items-center justify-between text-xs text-[#93C5FD] mb-1.5">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <MessageSquareQuote
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              />
                              Example query
                            </span>
                            <span className="text-[#6B7280] group-hover/query:text-[#D1D5DB] transition-colors">
                              {isExpanded ? 'Hide note' : 'How it helps'}
                            </span>
                          </div>
                          <p className="text-sm text-[#E5E7EB] italic leading-relaxed">
                            “{item.exampleQuery}”
                          </p>
                        </button>

                        {isExpanded && (
                          <p className="mt-2.5 text-xs text-[#9CA3AF] leading-relaxed">
                            MEMNEX searches transcripts saved from earlier
                            conversations and returns only details grounded in
                            recorded audio.
                          </p>
                        )}
                      </div>
                    )}

                    {isDementia && item.disclaimer && (
                      <div className="rounded-lg bg-white/[0.03] border border-white/[0.08] p-3.5 flex items-start gap-2.5">
                        <ShieldAlert
                          className="w-4 h-4 text-[#93C5FD] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-xs leading-relaxed text-[#D1D5DB]">
                          {item.disclaimer}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
