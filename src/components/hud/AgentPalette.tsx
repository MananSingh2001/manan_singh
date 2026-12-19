"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CornerDownLeft, ShieldCheck, Sparkles, X } from "lucide-react";
import { ORACLE_PROMPTS, REALMS } from "@/data/portfolio";
import {
  askOracle,
  type OracleCitation,
  type OracleResponse,
} from "@/lib/grounded-agent";

interface AgentPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (realmIndex: number, branchIndex?: number) => void;
}

export function AgentPalette({ isOpen, onClose, onNavigate }: AgentPaletteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState<OracleResponse | null>(null);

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
    setResponse(askOracle(text));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setResponse(askOracle(query));
  };

  const handleCitationClick = (citation: OracleCitation) => {
    onNavigate(citation.realmIndex, citation.branchIndex);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[11vh] sm:pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="The Oracle — Grounded Portfolio Agent"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close The Oracle"
        className="fixed inset-0 bg-[#030408]/80 backdrop-blur-sm cursor-default"
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl rounded-2xl border border-[#F5C451]/25 bg-[#090D16]/95 shadow-[0_32px_90px_rgba(0,0,0,0.82)] backdrop-blur-xl overflow-hidden">
        {/* Bifrost top hairline */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-[#38BDF8] via-[#F5C451] to-[#A855F7]"
        />

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#F5C451]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>THE ORACLE {"//"} GROUNDED YGGDRASIL AGENT</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline font-mono text-[10px] text-slate-500">
              ESC to close
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-md p-1 text-slate-400 hover:bg-white/[0.07] hover:text-slate-100 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]"
        >
          <span className="font-mono text-xs text-[#F5C451] select-none">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask The Oracle about MCP, Sourcebound, Core Web Vitals, or contact..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none font-sans"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-lg border border-[#F5C451]/40 bg-[#F5C451]/12 px-2.5 py-1.5 font-mono text-[11px] text-amber-100 hover:bg-[#F5C451]/22 transition-colors cursor-pointer"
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
                    response.grounded ? "text-[#10B981]" : "text-[#F5C451]"
                  }`}
                />
                <span className={response.grounded ? "text-[#10B981]" : "text-[#F5C451]"}>
                  {response.grounded
                    ? "Grounded in verified resume corpus"
                    : "Out of corpus — honest refusal"}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-100">
                {response.answer}
              </p>

              {response.highlights.length > 0 && (
                <ul className="space-y-1.5 rounded-xl border border-[#F5C451]/15 bg-[#F5C451]/[0.03] p-3">
                  {response.highlights.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-[11px] leading-relaxed text-slate-200"
                    >
                      <span className="text-[#F5C451] mr-2">·</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {response.citations.length > 0 && (
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase mb-2">
                    Realm Citations (click to travel)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {response.citations.map((cite) => (
                      <button
                        key={cite.label}
                        type="button"
                        onClick={() => handleCitationClick(cite)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/[0.09] px-2.5 py-1.5 font-mono text-[11px] text-cyan-100 hover:border-[#38BDF8]/65 hover:bg-[#38BDF8]/18 transition-colors cursor-pointer"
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
                Suggested Inquiries
              </p>
              <div className="flex flex-col gap-1.5">
                {ORACLE_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => runPrompt(prompt)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 text-left text-sm text-slate-200 hover:border-[#F5C451]/40 hover:bg-[#F5C451]/[0.06] hover:text-amber-100 transition-colors cursor-pointer"
                  >
                    <span>{prompt}</span>
                    <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Realm Quick Jump */}
          <div className="pt-3 border-t border-white/[0.08]">
            <p className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase mb-2">
              Travel to Realm
            </p>
            <div className="flex flex-wrap gap-1.5">
              {REALMS.map((realm) => (
                <button
                  key={realm.id}
                  type="button"
                  onClick={() => {
                    onNavigate(realm.index);
                    onClose();
                  }}
                  className="rounded-md border border-white/[0.09] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-slate-300 hover:border-[#F5C451]/45 hover:text-[#F5C451] transition-colors cursor-pointer"
                >
                  {realm.code} {realm.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
