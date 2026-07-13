"use client";

import { useEffect, useState } from "react";
import { Share2, ArrowRight, TrendingUp } from "lucide-react";
import Topbar from "@/components/Topbar";
import { useStore } from "@/lib/store";
import { getMBTIProfile } from "@/lib/mbti-engine";

export default function TimelinePage() {
  const { timelineHistory } = useStore();
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 100);
    return () => clearTimeout(t);
  }, []);

  function shareTimeline() {
    const text = timelineHistory
      .map((t) => `${t.date}: ${t.type} (${t.label})`)
      .join(" → ");
    navigator.clipboard.writeText(
      `My MBTI Personality Journey:\n${text}\n\nDiscover yours at PersonaAI`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <Topbar title="Personality Timeline" subtitle="How your type has evolved over time" />

      <div className="p-5 md:p-8 max-w-lg">
        {timelineHistory.length === 0 ? (
          <div className="card p-8 text-center">
            <div className="text-text-faint text-sm mb-4">No test history yet. Take the MBTI test to start your timeline.</div>
            <a href="/test" className="btn-primary text-sm inline-block px-5 py-2">Take Free Test</a>
          </div>
        ) : (
          <div className="card p-7">
            <div className="flex items-center justify-between mb-6">
              <div className="font-display font-semibold">Your Journey</div>
              <button
                onClick={shareTimeline}
                className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1.5"
              >
                <Share2 size={12} />
                {copied ? "Copied!" : "Share"}
              </button>
            </div>

            <div className="relative pl-8">
              {/* Vertical line */}
              <div
                className="absolute left-[9px] top-2 bottom-8 w-px"
                style={{ background: "var(--border-strong)" }}
              />

              {timelineHistory.map((t, i) => {
                const isLatest = i === timelineHistory.length - 1;
                const prev = timelineHistory[i - 1];
                const changed = prev && prev.type !== t.type;
                const profile = getMBTIProfile(t.type as any);
                const delay = i * 150;

                return (
                  <div
                    key={`${t.date}-${i}`}
                    className="relative pb-10 last:pb-0"
                    style={{
                      opacity: revealed ? 1 : 0,
                      transform: revealed ? "translateY(0)" : "translateY(16px)",
                      transition: `opacity 0.4s ease ${delay}ms, transform 0.4s ease ${delay}ms`,
                    }}
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute -left-8 top-0.5 w-[19px] h-[19px] rounded-full border-2 flex items-center justify-center"
                      style={{
                        borderColor: isLatest ? "var(--brand-purple)" : "var(--border-strong)",
                        background: isLatest ? "var(--brand-purple)" : "var(--bg)",
                      }}
                    />

                    <div className="text-xs text-text-muted mb-1.5">{t.date}</div>

                    <div className="flex items-start gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-extrabold text-sm text-white shrink-0"
                        style={{
                          background: isLatest
                            ? "var(--brand-gradient)"
                            : "var(--surface-2)",
                          color: isLatest ? "white" : "var(--text-muted)",
                        }}
                      >
                        {t.type}
                      </div>
                      <div>
                        <div className="font-display font-bold text-lg leading-tight">
                          {t.type}
                        </div>
                        <div className="text-sm text-text-muted">{t.label}</div>
                        {isLatest && (
                          <span
                            className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full font-bold"
                            style={{ background: "color-mix(in srgb, var(--brand-purple) 15%, transparent)", color: "var(--brand-purple)" }}
                          >
                            Current
                          </span>
                        )}
                        {changed && (
                          <div className="flex items-center gap-1.5 mt-1 text-[11px] text-text-faint">
                            <TrendingUp size={11} style={{ color: "var(--success)" }} />
                            <span>Changed from {prev.type} ({prev.label})</span>
                          </div>
                        )}
                        <p className="text-xs text-text-faint mt-1.5 leading-relaxed max-w-xs">
                          {profile.tagline}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Next test CTA */}
              <div
                className="relative"
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: `opacity 0.4s ease ${timelineHistory.length * 150}ms`,
                }}
              >
                <div
                  className="absolute -left-8 top-0.5 w-[19px] h-[19px] rounded-full border-2 border-dashed flex items-center justify-center"
                  style={{ borderColor: "var(--border-strong)", background: "var(--bg)" }}
                />
                <div className="text-xs text-text-faint mb-1">Next test</div>
                <a
                  href="/test"
                  className="flex items-center gap-2 text-sm text-text-muted hover:text-text transition-colors"
                >
                  Re-take the test to update your timeline
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        {timelineHistory.length > 1 && (
          <div className="card p-5 mt-4">
            <div className="font-display font-semibold text-sm mb-3">Journey Stats</div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="font-display font-bold text-xl text-gradient">{timelineHistory.length}</div>
                <div className="text-[11px] text-text-muted mt-1">Tests Taken</div>
              </div>
              <div>
                <div className="font-display font-bold text-xl text-gradient">
                  {new Set(timelineHistory.map((t) => t.type)).size}
                </div>
                <div className="text-[11px] text-text-muted mt-1">Unique Types</div>
              </div>
              <div>
                <div className="font-display font-bold text-xl text-gradient">
                  {timelineHistory[timelineHistory.length - 1]?.type ?? "—"}
                </div>
                <div className="text-[11px] text-text-muted mt-1">Current Type</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
