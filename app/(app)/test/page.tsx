"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Topbar from "@/components/Topbar";
import { ProgressBar } from "@/components/ui";
import {
  mbtiQuestions,
  TOTAL_QUESTIONS,
  DIMENSION_LABELS,
  scoreAnswers,
  type Dimension,
} from "@/lib/mbti-engine";
import { useStore } from "@/lib/store";

const DIMENSION_COLORS: Record<Dimension, string> = {
  EI: "var(--cat-self)",
  SN: "var(--cat-career)",
  TF: "var(--cat-relationship)",
  JP: "var(--cat-growth)",
};

export default function TestPage() {
  const router = useRouter();
  const { setMBTIScores } = useStore();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const [slideDir, setSlideDir] = useState<"in" | "out">("in");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const question = mbtiQuestions[index];
  const questionNumber = index + 1;
  const pct = Math.round((questionNumber / TOTAL_QUESTIONS) * 100);
  const dimLabel = DIMENSION_LABELS[question.dimension];
  const dimColor = DIMENSION_COLORS[question.dimension];

  // Per-dimension progress
  const dimCounts: Record<Dimension, number> = { EI: 0, SN: 0, TF: 0, JP: 0 };
  for (const q of mbtiQuestions.slice(0, index)) {
    dimCounts[q.dimension]++;
  }

  const goNext = useCallback(() => {
    if (animating) return;

    // Save answer
    const newAnswers = { ...answers };
    if (selected !== null) {
      newAnswers[question.id] = selected;
    }
    setAnswers(newAnswers);

    if (index >= TOTAL_QUESTIONS - 1) {
      // Compute result and persist via store (also updates timeline)
      const scores = scoreAnswers(newAnswers);
      setMBTIScores(scores);
      router.push("/result");
      return;
    }

    // Animate out → in
    setSlideDir("out");
    setAnimating(true);
    setTimeout(() => {
      setIndex((i) => i + 1);
      setSelected(null);
      setSlideDir("in");
      setTimeout(() => setAnimating(false), 300);
    }, 250);
  }, [animating, answers, index, question.id, router, selected]);

  const goPrev = useCallback(() => {
    if (animating || index === 0) return;
    setSlideDir("out");
    setAnimating(true);
    setTimeout(() => {
      const prevQ = mbtiQuestions[index - 1];
      setIndex((i) => i - 1);
      setSelected(answers[prevQ.id] ?? null);
      setSlideDir("in");
      setTimeout(() => setAnimating(false), 300);
    }, 250);
  }, [animating, answers, index]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key >= "1" && e.key <= "5") setSelected(Number(e.key) - 1);
      if (e.key === "Enter" && selected !== null) goNext();
      if (e.key === "ArrowRight" && selected !== null) goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, goNext, goPrev]);

  if (!mounted) return null;

  return (
    <>
      <Topbar
        title="MBTI Personality Test"
        subtitle="Answer honestly — there are no right or wrong answers."
      />

      <div className="p-5 md:p-8 flex justify-center">
        <div className="w-full max-w-xl">
          {/* Progress Header */}
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-text-muted">
              Question <span className="font-semibold text-text">{questionNumber}</span> / {TOTAL_QUESTIONS}
            </span>
            <span className="font-semibold" style={{ color: "var(--brand-purple)" }}>
              {pct}%
            </span>
          </div>
          <ProgressBar value={pct} height={6} />

          {/* Dimension mini-bars */}
          <div className="grid grid-cols-4 gap-2 mt-4 mb-6">
            {(["EI", "SN", "TF", "JP"] as Dimension[]).map((dim) => {
              const total = mbtiQuestions.filter((q) => q.dimension === dim).length;
              const done = dimCounts[dim];
              const isActive = question.dimension === dim;
              return (
                <div key={dim}>
                  <div
                    className="text-[10px] font-bold uppercase tracking-wider mb-1 transition-colors"
                    style={{ color: isActive ? DIMENSION_COLORS[dim] : "var(--text-faint)" }}
                  >
                    {DIMENSION_LABELS[dim].poles}
                  </div>
                  <div
                    className="w-full rounded-full overflow-hidden"
                    style={{ height: 3, background: "var(--surface-2)" }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.round((done / total) * 100)}%`,
                        background: DIMENSION_COLORS[dim],
                        opacity: isActive ? 1 : 0.5,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Question Card */}
          <div
            className="card p-7 md:p-9"
            style={{
              transition: "opacity 0.25s ease, transform 0.25s ease",
              opacity: animating ? 0 : 1,
              transform: animating
                ? slideDir === "out"
                  ? "translateX(-24px)"
                  : "translateX(24px)"
                : "translateX(0)",
            }}
          >
            {/* Dimension badge */}
            <div className="flex items-center gap-2 mb-5">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
                style={{
                  background: `color-mix(in srgb, ${dimColor} 14%, transparent)`,
                  color: dimColor,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: dimColor }}
                />
                {dimLabel.name} · {dimLabel.poles}
              </span>
              <span className="text-[11px] text-text-faint ml-auto">
                Press 1–5 to select
              </span>
            </div>

            <p className="text-lg md:text-xl font-display font-medium leading-snug mb-8">
              {question.text}
            </p>

            <div className="flex flex-col gap-2.5">
              {question.options.map((opt, i) => {
                const active = selected === i;
                return (
                  <button
                    key={opt}
                    onClick={() => setSelected(i)}
                    className="text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all duration-150 group relative overflow-hidden"
                    style={
                      active
                        ? {
                            background: "var(--brand-gradient)",
                            borderColor: "transparent",
                            color: "white",
                            transform: "scale(1.01)",
                          }
                        : {
                            background: "var(--surface-2)",
                            borderColor: "var(--border)",
                            color: "var(--text-muted)",
                          }
                    }
                  >
                    <span
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border text-[10px] font-bold flex items-center justify-center transition-all"
                      style={
                        active
                          ? {
                              background: "rgba(255,255,255,0.25)",
                              borderColor: "rgba(255,255,255,0.4)",
                              color: "white",
                            }
                          : {
                              background: "var(--surface)",
                              borderColor: "var(--border-strong)",
                              color: "var(--text-faint)",
                            }
                      }
                    >
                      {i + 1}
                    </span>
                    <span className="pl-8">{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <button
                onClick={goPrev}
                disabled={index === 0}
                className="text-sm text-text-muted hover:text-text transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1"
              >
                ← Back
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={goNext}
                  className="text-sm text-text-faint hover:text-text-muted transition-colors"
                >
                  Skip
                </button>
                <button
                  onClick={goNext}
                  disabled={selected === null}
                  className="btn-primary text-sm px-6 py-2.5 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {index >= TOTAL_QUESTIONS - 1 ? "See Results ✨" : "Next →"}
                </button>
              </div>
            </div>
          </div>

          {/* Keyboard hint */}
          <p className="text-center text-[11px] text-text-faint mt-4">
            Use ← → arrow keys to navigate · Enter to confirm
          </p>
        </div>
      </div>
    </>
  );
}
