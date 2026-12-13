import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { SOCIAL_IMPACT_GOALS } from '../data/memnexData';

export default function SocialImpactSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="social-impact"
      className="py-24 sm:py-28 border-b border-white/[0.06] bg-[#080A0E]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B0D12] min-h-[300px]">
              {!imgError ? (
                <img
                  src="/src/assets/images/social_impact_human_purpose_1797185755028.jpg"
                  alt="Family members and caregivers helping an older relative organize notes together at home"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#101521] to-[#080A0E]">
                  <HeartHandshake
                    className="w-8 h-8 text-[#93C5FD] mb-3"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-[#9CA3AF]">
                    Human-centered memory support across generations.
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080A0E]/60 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Editorial Narrative & Goals */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#93C5FD] mb-3">
              Social Impact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.15]">
              TECHNOLOGY WITH A HUMAN PURPOSE.
            </h2>
            <p className="mt-5 text-base text-[#9CA3AF] leading-relaxed">
              Artificial intelligence is most meaningful when it quietly
              reduces everyday cognitive strain and helps people stay connected
              to the moments, instructions, and relationships that matter.
            </p>

            <ul className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {SOCIAL_IMPACT_GOALS.map((goal, idx) => (
                <li
                  key={idx}
                  className="py-4 flex items-start gap-4 text-sm sm:text-[15px] text-[#E5E7EB]"
                >
                  <span className="font-mono text-xs tabular-nums text-[#60A5FA] mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
