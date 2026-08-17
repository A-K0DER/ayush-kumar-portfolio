"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const COMMAND = "curl -s api.ayushkumar.dev/whoami | jq";

export default function HeroTerminal() {
  const [typed, setTyped] = useState("");
  const [showResponse, setShowResponse] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      const frame = requestAnimationFrame(() => {
        setTyped(COMMAND);
        setShowResponse(true);
      });
      return () => cancelAnimationFrame(frame);
    }

    const msPerChar = 28;
    const start = performance.now();
    let frame = 0;
    let responseTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const chars = Math.min(COMMAND.length, Math.floor(elapsed / msPerChar));
      setTyped(COMMAND.slice(0, chars));
      if (chars < COMMAND.length) {
        frame = requestAnimationFrame(tick);
      } else {
        responseTimer = window.setTimeout(() => setShowResponse(true), 280);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(responseTimer);
    };
  }, []);

  return (
    <div
      id="top"
      className="scroll-mt-16 rounded-lg border border-border bg-panel/70 shadow-2xl shadow-black/40 overflow-hidden"
    >
      <div className="flex items-center gap-2 border-b border-border-soft bg-bg-raised/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red/70" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/70" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-green/70" aria-hidden="true" />
        <span className="ml-3 font-mono text-xs text-fg-dim">whoami — zsh</span>
      </div>

      <div className="p-5 sm:p-8 font-mono text-[13px] sm:text-[15px] leading-relaxed">
        <h1 className="sr-only">{profile.name} — {profile.role}</h1>

        <div>
          <span className="text-teal">ayush@dev</span>
          <span className="text-fg-dim">:</span>
          <span className="text-amber">~</span>
          <span className="text-fg-dim">$ </span>
          <span className="text-fg">{typed}</span>
          {!showResponse && <span className="cursor-blink" aria-hidden="true" />}
        </div>

        {showResponse && (
          <div className="mt-4">
            <Line delay={0}>{"{"}</Line>
            <Line delay={40}>
              <Indent />
              <Key>&quot;name&quot;</Key>
              <Punct>: </Punct>
              <Str className="text-base sm:text-lg font-semibold">
                &quot;{profile.name}&quot;
              </Str>
              <Punct>,</Punct>
            </Line>
            <Line delay={80}>
              <Indent />
              <Key>&quot;role&quot;</Key>
              <Punct>: </Punct>
              <Str>&quot;{profile.role}&quot;</Str>
              <Punct>,</Punct>
            </Line>
            <Line delay={120}>
              <Indent />
              <Key>&quot;location&quot;</Key>
              <Punct>: </Punct>
              <Str>&quot;{profile.location}&quot;</Str>
              <Punct>,</Punct>
            </Line>
            <Line delay={160}>
              <Indent />
              <Key>&quot;focus&quot;</Key>
              <Punct>: [</Punct>
            </Line>
            {profile.focus.map((item, idx) => (
              <Line key={item} delay={180 + idx * 30}>
                <Indent level={2} />
                <Str>&quot;{item}&quot;</Str>
                {idx < profile.focus.length - 1 && <Punct>,</Punct>}
              </Line>
            ))}
            <Line delay={180 + profile.focus.length * 30 + 20}>
              <Indent />
              <Punct>],</Punct>
            </Line>
            <Line delay={180 + profile.focus.length * 30 + 60}>
              <Indent />
              <Key>&quot;status&quot;</Key>
              <Punct>: </Punct>
              <Str className="text-green">&quot;{profile.status}&quot;</Str>
            </Line>
            <Line delay={180 + profile.focus.length * 30 + 100}>
              {"}"}
              <span className="cursor-blink" aria-hidden="true" />
            </Line>

            <p
              className="reveal mt-5 max-w-xl text-[13px] italic leading-relaxed text-fg-dim"
              style={{ animationDelay: `${180 + profile.focus.length * 30 + 160}ms` }}
            >
              <span className="text-fg-muted not-italic">{"// "}</span>
              {profile.summary}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <div className="reveal" style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Indent({ level = 1 }: { level?: number }) {
  return <span className="inline-block" style={{ width: `${level * 1.25}em` }} />;
}

function Key({ children }: { children: React.ReactNode }) {
  return <span className="text-teal">{children}</span>;
}

function Punct({ children }: { children: React.ReactNode }) {
  return <span className="text-fg-dim">{children}</span>;
}

function Str({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`text-amber ${className}`}>{children}</span>;
}
