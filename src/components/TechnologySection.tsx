import { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Database,
  FileAudio,
  MessageSquare,
  Mic,
  Search,
} from 'lucide-react';
import { ARCHITECTURE_PIPELINE, TECH_LAYERS } from '../data/memnexData';

const NODE_ICONS: Record<string, typeof Mic> = {
  'node-wearable': Mic,
  'node-audio': FileAudio,
  'node-speech': Cpu,
  'node-db': Database,
  'node-search': Search,
  'node-user': MessageSquare,
};

export default function TechnologySection() {
  const [selectedTechId, setSelectedTechId] = useState<string>('moonshine');

  return (
    <section
      id="technology"
      className="py-24 sm:py-28 border-b border-white/[0.06] bg-[#080A0E]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#93C5FD] mb-3">
            The Technology
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F8FAFC] leading-[1.15]">
            INTELLIGENCE BEHIND THE MEMORY.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            MEMNEX combines reliable local audio capture, modern speech
            recognition, structured persistent storage, and focused retrieval.
          </p>
        </div>

        {/* Technical Architecture Diagram */}
        <div className="mt-14 rounded-2xl bg-[#0B0D12] border border-white/[0.08] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-white/[0.08]">
            <div>
              <h3 className="font-display text-lg font-medium text-[#F4F6FA]">
                System Architecture Pipeline
              </h3>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Select any stage in the flow to inspect its underlying component.
              </p>
            </div>
            <span className="text-xs font-mono text-[#60A5FA]">
              6-Stage Processing Flow
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-stretch">
            {ARCHITECTURE_PIPELINE.map((node, index) => {
              const Icon = NODE_ICONS[node.id] ?? Cpu;
              const isSelected = selectedTechId === node.techId;

              return (
                <div key={node.id} className="relative flex items-stretch">
                  <button
                    type="button"
                    onClick={() => setSelectedTechId(node.techId)}
                    className={`w-full text-left rounded-xl p-4 border transition-all duration-150 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                      isSelected
                        ? 'bg-[#111723] border-[#3B82F6]/60'
                        : 'bg-[#060709] border-white/[0.08] hover:border-white/[0.18]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <Icon
                        className={`w-4 h-4 ${
                          isSelected ? 'text-[#60A5FA]' : 'text-[#9CA3AF]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px] tabular-nums text-[#6B7280]">
                        0{index + 1}
                      </span>
                    </div>
                    <div>
                      <div className="text-xs font-semibold tracking-wide text-[#F4F6FA]">
                        {node.label}
                      </div>
                      <div className="mt-1 text-xs text-[#9CA3AF] leading-snug">
                        {node.sublabel}
                      </div>
                    </div>
                  </button>

                  {index < ARCHITECTURE_PIPELINE.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex items-center justify-center -mr-2.5 ml-0.5 z-10 text-[#4B5563]"
                    >
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 7 Technology Stack Layers */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TECH_LAYERS.map((layer) => {
            const isHighlighted = selectedTechId === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedTechId(layer.id)}
                className={`text-left rounded-xl p-6 border transition-all duration-150 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                  isHighlighted
                    ? 'bg-[#101520] border-[#3B82F6]/50'
                    : 'bg-[#0B0D12] border-white/[0.08] hover:border-white/[0.16]'
                }`}
              >
                <div>
                  <div className="text-xs font-medium text-[#60A5FA]">
                    {layer.stageLabel}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-medium text-[#F4F6FA]">
                    {layer.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#D1D5DB]">
                    {layer.role}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9CA3AF]">
                    {layer.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
