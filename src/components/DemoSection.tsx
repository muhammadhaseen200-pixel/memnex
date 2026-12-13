import { useState, FormEvent } from 'react';
import { CornerDownLeft, Database, RotateCcw, Send } from 'lucide-react';
import {
  DEMO_SUGGESTIONS,
  resolveDemoAnswer,
  SAMPLE_MEMORY,
} from '../data/memnexData';

interface Message {
  id: number;
  sender: 'user' | 'memnex';
  text: string;
  sourceExcerpt?: string;
  matched?: boolean;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    sender: 'memnex',
    text: 'Ask a question about the saved sample memory on the left, or choose one of the suggested prompts below.',
  },
];

export default function DemoSection() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');

  const submitQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const result = resolveDemoAnswer(trimmed);
    const baseId = Date.now();

    setMessages((prev) => [
      ...prev,
      {
        id: baseId,
        sender: 'user',
        text: trimmed,
      },
      {
        id: baseId + 1,
        sender: 'memnex',
        text: result.answer,
        sourceExcerpt: result.sourceExcerpt,
        matched: result.matched,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuestion(input);
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInput('');
  };

  return (
    <section
      id="demo"
      className="py-24 sm:py-28 border-b border-white/[0.06] bg-[#060709]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#93C5FD] mb-3">
            Interactive Demonstration
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.15]">
            Experience Grounded Memory Retrieval.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Simulated demonstration using sample information only · Not a live
            connection to a physical wearable device.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Sample Saved Memory Store */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#93C5FD]">
                  <Database className="w-4 h-4" aria-hidden="true" />
                  Sample Saved Memory
                </span>
                <span className="text-xs text-[#6B7280]">SQLite Entry #01</span>
              </div>

              <div className="mt-6 rounded-xl bg-[#060709] border border-white/[0.08] p-5">
                <p className="text-xs text-[#9CA3AF] mb-2">
                  Transcript excerpt
                </p>
                <p className="text-base sm:text-lg font-medium text-[#F4F6FA] leading-relaxed">
                  “{SAMPLE_MEMORY}”
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-[#9CA3AF] mb-3">
                  Suggested questions
                </p>
                <div className="flex flex-col gap-2.5">
                  {DEMO_SUGGESTIONS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => submitQuestion(prompt)}
                      className="w-full text-left px-4 py-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-[#3B82F6]/40 text-sm text-[#E5E7EB] flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                    >
                      <span>{prompt}</span>
                      <CornerDownLeft
                        className="w-3.5 h-3.5 text-[#60A5FA] shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-6 pt-5 border-t border-white/[0.08] text-xs leading-relaxed text-[#6B7280]">
              This simulation answers strictly from the single saved memory
              above. Unrelated questions demonstrate how MEMNEX refuses to
              invent unrecorded facts.
            </p>
          </div>

          {/* Right Column: Simulated Conversational Retrieval Interface */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0B0D12] border border-white/[0.08] flex flex-col min-h-[460px]">
            <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-medium text-[#F4F6FA]">
                  MEMNEX Retrieval Simulation
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Sample Mode · Grounded in Sample Memory
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#D1D5DB] hover:text-white rounded-md border border-white/[0.1] hover:bg-white/[0.05] transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[380px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#121620] border border-white/[0.08] text-[#E5E7EB]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.sourceExcerpt && (
                      <div className="mt-2.5 pt-2.5 border-t border-white/[0.08] text-xs text-[#9CA3AF]">
                        <span className="font-medium text-[#93C5FD]">
                          {msg.matched ? 'Matched source: ' : 'Status: '}
                        </span>
                        <span>{msg.sourceExcerpt}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-white/[0.08] flex items-center gap-3"
            >
              <label htmlFor="demo-question-input" className="sr-only">
                Ask a question about the sample memory
              </label>
              <input
                id="demo-question-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about the saved biology memory..."
                className="flex-1 bg-[#060709] border border-white/[0.1] focus:border-[#3B82F6] rounded-lg px-4 py-2.5 text-sm text-[#F4F6FA] placeholder:text-[#6B7280] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#060709] bg-[#F4F6FA] hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
              >
                <span>Ask</span>
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
