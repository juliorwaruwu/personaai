"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Share2, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import Topbar from "@/components/Topbar";
import { ProgressBar } from "@/components/ui";
import {
  getMBTIProfile,
  getTraitBars,
  type MBTIScores,
  type MBTIProfile,
} from "@/lib/mbti-engine";
import { useStore } from "@/lib/store";

export default function ResultPage() {
  const router = useRouter();
  const { mbtiScores } = useStore();
  const [scores, setScores] = useState<MBTIScores | null>(null);
  const [profile, setProfile] = useState<MBTIProfile | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showStrengths, setShowStrengths] = useState(false);
  const [showCareers, setShowCareers] = useState(false);

  useEffect(() => {
    // Prefer the store (set after test completion), fall back to raw localStorage
    const source: MBTIScores | null = mbtiScores ?? (() => {
      const raw = localStorage.getItem("mbti_result");
      if (!raw) return null;
      try { return JSON.parse(raw); } catch { return null; }
    })();

    if (!source) {
      router.push("/test");
      return;
    }
    setScores(source);
    setProfile(getMBTIProfile(source.mbti));
    setTimeout(() => setRevealed(true), 120);
  }, [router, mbtiScores]);

  if (!scores || !profile) {
    return (
      <>
        <Topbar title="Your Personality Result" />
        <div className="flex items-center justify-center h-64 text-text-muted">
          <div className="text-center">
            <div className="w-10 h-10 rounded-full border-2 animate-spin mx-auto mb-4"
              style={{ borderColor: "var(--brand-purple)", borderTopColor: "transparent" }} />
            <p className="text-sm">Analyzing your answers…</p>
          </div>
        </div>
      </>
    );
  }

  const traitBars = getTraitBars(scores);
  const displayConfidence = Math.round(60 + (scores.confidence / 100) * 39);

  function handleShare() {
    const text = `I just discovered I'm ${scores!.mbti} — ${profile!.label}!\n\n"${profile!.tagline}"\n\nDiscover your MBTI at PersonaAI →`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  const anim = (delay: number) => ({
    opacity: revealed ? 1 : 0,
    transform: revealed ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 0.45s ease ${delay}ms, transform 0.45s ease ${delay}ms`,
  });

  return (
    <>
      <Topbar title="Your Personality Result" subtitle={`${scores.mbti} · ${profile.label}`} />

      <div className="p-5 md:p-8 max-w-lg space-y-5">

        {/* ── Hero type card ── */}
        <div className="card p-8 text-center relative overflow-hidden" style={anim(0)}>
          <div className="absolute inset-0 opacity-[0.06]" style={{ background: "var(--brand-gradient)" }} />
          <div className="relative">
            {/* Confidence badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold mb-5"
              style={{ background: "color-mix(in srgb, var(--success) 15%, transparent)", color: "var(--success)" }}>
              {displayConfidence}% confidence match
            </div>

            {/* Type */}
            <div className="font-display font-extrabold text-7xl text-gradient mb-1 leading-none">
              {scores.mbti}
            </div>
            <div className="font-display font-bold text-xl mb-2">{profile.label}</div>
            <p className="text-sm text-text-muted italic mb-7 leading-relaxed">"{profile.tagline}"</p>
            <p className="text-sm text-text leading-relaxed mb-7">{profile.summary}</p>

            <div className="flex gap-3">
              <button onClick={handleShare}
                className="flex-1 btn-secondary text-sm flex items-center justify-center gap-2 py-2.5">
                <Share2 size={14} />
                {copied ? "Copied!" : "Share Result"}
              </button>
              <Link href="/test" className="flex-1 btn-secondary text-sm flex items-center justify-center gap-2 py-2.5">
                <RefreshCw size={14} /> Retake
              </Link>
            </div>
          </div>
        </div>

        {/* ── Dimension bars ── */}
        <div className="card p-5" style={anim(100)}>
          <div className="font-display font-semibold text-sm mb-4">Your Dimension Scores</div>
          <div className="space-y-4">
            {traitBars.map((t) => (
              <div key={t.code}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium">{t.label} <span className="text-text-faint">({t.code})</span></span>
                  <span className="text-text-faint">{t.value}% · vs {t.opposite} {100 - t.value}%</span>
                </div>
                <ProgressBar value={t.value} height={8} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Big 5 ── */}
        {profile.bigFive && (
          <div className="card p-5" style={anim(180)}>
            <div className="font-display font-semibold text-sm mb-4">Big Five Traits</div>
            <div className="space-y-3">
              {profile.bigFive.map((b) => (
                <div key={b.trait}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-text-muted">{b.trait}</span>
                    <span className="font-semibold">{b.value}%</span>
                  </div>
                  <ProgressBar value={b.value} height={6} color={b.color} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── EQ ── */}
        {profile.eq && (
          <div className="card p-5" style={anim(240)}>
            <div className="font-display font-semibold text-sm mb-4">Emotional Intelligence</div>
            <div className="grid grid-cols-2 gap-4">
              {profile.eq.map((e) => (
                <div key={e.label} className="p-3 rounded-xl" style={{ background: "var(--surface-2)" }}>
                  <div className="text-xs text-text-faint mb-2">{e.label}</div>
                  <div className="font-display font-bold text-2xl text-gradient">{e.value}</div>
                  <div className="w-full h-1 rounded-full mt-2 overflow-hidden" style={{ background: "var(--border)" }}>
                    <div className="h-full rounded-full" style={{ width: `${e.value}%`, background: "var(--brand-gradient)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Strengths ── */}
        <div className="card p-5" style={anim(300)}>
          <button className="w-full flex items-center justify-between" onClick={() => setShowStrengths(!showStrengths)}>
            <div className="font-display font-semibold text-sm">Strengths & Blind Spots</div>
            {showStrengths ? <ChevronUp size={16} className="text-text-faint" /> : <ChevronDown size={16} className="text-text-faint" />}
          </button>
          {showStrengths && (
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "var(--success)" }}>Strengths</div>
                <div className="space-y-2">
                  {profile.strengths.map((s) => (
                    <div key={s.title} className="p-3 rounded-xl" style={{ background: "var(--surface-2)" }}>
                      <div className="text-sm font-semibold mb-0.5">{s.title}</div>
                      <div className="text-xs text-text-muted">{s.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "var(--danger)" }}>Blind Spots</div>
                <div className="space-y-2">
                  {profile.weaknesses.map((w) => (
                    <div key={w.title} className="p-3 rounded-xl" style={{ background: "var(--surface-2)" }}>
                      <div className="text-sm font-semibold mb-0.5">{w.title}</div>
                      <div className="text-xs text-text-muted">{w.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Top Careers ── */}
        <div className="card p-5" style={anim(360)}>
          <button className="w-full flex items-center justify-between" onClick={() => setShowCareers(!showCareers)}>
            <div className="font-display font-semibold text-sm">Top Career Matches</div>
            {showCareers ? <ChevronUp size={16} className="text-text-faint" /> : <ChevronDown size={16} className="text-text-faint" />}
          </button>
          {showCareers && (
            <div className="mt-4 space-y-2.5">
              {profile.careers.map((c) => (
                <div key={c.title} className="flex items-center gap-4">
                  <span className="text-xs font-bold w-5 text-text-faint">#{c.rank}</span>
                  <span className="text-sm font-medium flex-1">{c.title}</span>
                  <span className="text-xs font-bold" style={{ color: "var(--success)" }}>{c.match}%</span>
                  <div className="w-24">
                    <ProgressBar value={c.match} height={4} color="var(--success)" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Explore CTAs ── */}
        <div className="grid grid-cols-2 gap-3" style={anim(420)}>
          <Link href="/dashboard" className="btn-primary flex items-center justify-center gap-2 py-3 text-sm">
            Dashboard <ArrowRight size={14} />
          </Link>
          <Link href="/career" className="btn-secondary flex items-center justify-center gap-2 py-3 text-sm">
            Career Matches
          </Link>
          <Link href="/coach" className="btn-secondary flex items-center justify-center gap-2 py-3 text-sm">
            AI Coach
          </Link>
          <Link href="/compatibility" className="btn-secondary flex items-center justify-center gap-2 py-3 text-sm">
            Compatibility
          </Link>
        </div>
      </div>
    </>
  );
}
