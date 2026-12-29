"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mic, Sparkles } from "lucide-react";

const DEMO_PROMPTS = [
  "Which active construction projects are behind schedule?",
  "Simulate cashflow if Coastal payment is delayed 45 days...",
  "Calculate EVM metrics, CPI and SPI across active projects...",
  "We paid 9,400 KWD to Gulf Cement Co. for Al Noor Tower...",
];

export function HeroPromptBox() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [value, setValue] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % DEMO_PROMPTS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = value.trim() || DEMO_PROMPTS[promptIndex];
    setLoading(true);
    setResponse(null);
    setTimeout(() => {
      setLoading(false);
      setResponse(
        `Ballast AI analyzed "${query}" against the live ledger: Portfolio Health 85/100 · CPI 1.04 (Under Budget) · 8.4 months cash runway verified.`
      );
    }, 650);
  }

  return (
    <div className="mx-auto mt-9 w-full max-w-[540px]">
      <form
        onSubmit={handleSubmit}
        className="relative flex flex-col justify-between rounded-2xl bg-white p-4 text-left shadow-[0_24px_65px_-12px_rgba(3,18,64,0.28)] ring-1 ring-black/5 transition-shadow focus-within:shadow-[0_28px_75px_-10px_rgba(10,88,230,0.34)]"
      >
        <textarea
          rows={2}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder={DEMO_PROMPTS[promptIndex]}
          aria-label="Ask Ballast AI Business Brain"
          className="w-full resize-none bg-transparent px-1.5 pt-0.5 text-[14.5px] leading-relaxed text-[#0F1117] placeholder-[#8E95A5] outline-none"
        />

        <div className="mt-2 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() =>
              setValue("Show S-Curve planned vs actual progress and CPI for Al Noor Tower")
            }
            aria-label="Insert sample EVM query"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#7C8496] transition-colors hover:bg-[#F3F4F6] hover:text-[#0F1117]"
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="submit"
            aria-label="Ask Ballast AI"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1664FF] text-white shadow-[0_6px_16px_-4px_rgba(22,100,255,0.6)] transition-transform hover:scale-105 hover:bg-[#0E52DB]"
          >
            <ArrowUp className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
          </button>
        </div>
      </form>

      {loading ? (
        <div className="animate-chat-in mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#06183D]/70 px-4 py-2 text-[12.5px] text-white backdrop-blur-md">
          <span className="h-2 w-2 animate-ping rounded-full bg-blue-300" />
          Querying live operational PostgreSQL database...
        </div>
      ) : null}

      {response ? (
        <div className="animate-chat-in mt-3 rounded-xl border border-white/25 bg-[#06183D]/80 px-4 py-3 text-left text-[13px] leading-relaxed text-white/95 shadow-lg backdrop-blur-md">
          <span className="mb-1 inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-blue-300">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Ballast AI Business Brain
          </span>
          <p>{response}</p>
        </div>
      ) : null}
    </div>
  );
}
