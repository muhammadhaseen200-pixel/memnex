import { PRIVACY_PRINCIPLES } from '../data/memnexData';

export default function PrivacySection() {
  return (
    <section
      id="privacy"
      className="py-24 sm:py-28 border-b border-white/[0.06] bg-[#060709]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#93C5FD] mb-3">
            Privacy and Responsibility
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.15]">
            YOUR MEMORIES. YOUR CONTROL.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            A personal memory assistant must earn trust through transparent
            capture cues, strict user ownership, and honest boundaries around
            automated transcription.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRIVACY_PRINCIPLES.map((item, idx) => (
            <article
              key={item.number}
              className={`rounded-xl bg-[#0B0D12] border border-white/[0.08] p-7 flex flex-col justify-between ${
                idx === 3 ? 'lg:col-span-1' : ''
              } ${idx === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
            >
              <div>
                <span className="font-mono text-xs tabular-nums text-[#60A5FA]">
                  {item.number}
                </span>
                <h3 className="mt-3.5 font-display text-lg font-medium text-[#F4F6FA]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
