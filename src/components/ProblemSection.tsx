import { PROBLEM_BLOCKS } from '../data/memnexData';

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="py-24 sm:py-28 border-b border-white/[0.06] bg-[#060709]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#93C5FD] mb-3">
            The Problem
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.15]">
            WE EXPERIENCE MORE THAN WE CAN REMEMBER.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            Every day we encounter valuable information through conversations,
            lessons, meetings, and shared experiences—yet human memory alone
            cannot hold onto every detail when we need it most.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {PROBLEM_BLOCKS.map((block) => (
            <article
              key={block.number}
              className="rounded-xl bg-[#0B0D12] border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.16]"
            >
              <div>
                <span className="font-mono text-xs tabular-nums text-[#60A5FA]">
                  {block.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-[#F4F6FA]">
                  {block.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#9CA3AF]">
                  {block.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
