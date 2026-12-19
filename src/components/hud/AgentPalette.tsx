"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CornerDownLeft, ShieldCheck, Sparkles, X } from "lucide-react";
import { AGENT_PROMPTS, PHASES } from "@/data/portfolio";
import {
  askPortfolioAgent,
  type AgentCitation,
  type AgentResponse,
} from "@/lib/grounded-agent";

interface AgentPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (phaseIndex: number, systemIndex?: number) => void;
}

export function AgentPalette({ isOpen, onClose, onNavigate }: AgentPaletteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<AgentResponse | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const runPrompt = (text: string) => {
    setQuery(text);
    setResponse(askPortfolioAgent(text));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setResponse(askPortfolioAgent(query));
  };

  const handleCitationClick = (citation: AgentCitation) => {
    onNavigate(citation.phaseIndex, citation.systemIndex);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[11vh] sm:pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="MANAN.SYS Grounded Agent"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close agent palette"
        className="fixed inset-0 bg-[#04060A]/80 backdrop-blur-sm cursor-default"
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl rounded-2xl border border-white/[0.12] bg-[#0B101A]/95 shadow-[0_30px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl overflow-hidden">
        {/* Top gold-cyan hairline */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-cyan-400/70 via-amber-400/70 to-emerald-400/70"
        />

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.07]">
          <div className="flex items-center gap-2 font-mono text-[11px] text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>MANAN.SYS // GROUNDED MINI-AGENT</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline font-mono text-[10px] text-slate-500">
              ESC to close
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-md p-1 text-slate-400 hover:bg-white/[0.06] hover:text-slate-100 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.07]">
          <span className="font-mono text-xs text-cyan-400 select-none">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about MCP work, Sourcebound evals, Micro-Frontends, or contact..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none font-sans"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-400/10 px-2.5 py-1.5 font-mono text-[11px] text-amber-200 hover:bg-amber-400/20 transition-colors cursor-pointer"
          >
            <span>Ask</span>
            <CornerDownLeft className="h-3 w-3" />
          </button>
        </form>

        {/* Body */}
        <div className="max-h-[55vh] overflow-y-auto p-4 space-y-4">
          {response ? (
            <div className="space-y-3.5">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                <ShieldCheck
                  className={`h-3.5 w-3.5 ${
                    response.grounded ? "text-emerald-400" : "text-amber-400"
                  }`}
                />
                <span className={response.grounded ? "text-emerald-300" : "text-amber-300"}>
                  {response.grounded
                    ? "Grounded in portfolio.ts corpus"
                    : "Out of corpus — honest refusal"}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-100">
                {response.answer}
              </p>

              {response.highlights.length > 0 && (
                <ul className="space-y-1.5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
                  {response.highlights.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-[11px] leading-relaxed text-slate-300"
                    >
                      <span className="text-cyan-400 mr-2">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {response.citations.length > 0 && (
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase mb-2">
                    Citations (click to jump)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {response.citations.map((cite) => (
                      <button
                        key={cite.label}
                        type="button"
                        onClick={() => handleCitationClick(cite)}
                        className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-400/[0.08] px-2.5 py-1.5 font-mono text-[11px] text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-400/15 transition-colors cursor-pointer"
                      >
                        <span>[{cite.label}]</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase mb-2.5">
                Quick Prompts
              </p>
              <div className="flex flex-col gap-1.5">
                {AGENT_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => runPrompt(prompt)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 text-left text-sm text-slate-200 hover:border-amber-400/35 hover:bg-amber-400/[0.05] hover:text-amber-100 transition-colors cursor-pointer"
                  >
                    <span>{prompt}</span>
                    <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Jump Strip */}
          <div className="pt-3 border-t border-white/[0.07]">
            <p className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase mb-2">
              Jump to Phase
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PHASES.map((phase) => (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => {
                    onNavigate(phase.index);
                    onClose();
                  }}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors cursor-pointer"
                >
                  {phase.code} {phase.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
