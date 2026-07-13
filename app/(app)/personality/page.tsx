"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Topbar from "@/components/Topbar";
import { ProgressBar } from "@/components/ui";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import {
  getMBTIProfile,
  getTraitBars,
  type MBTIScores,
  type MBTIProfile,
} from "@/lib/mbti-engine";

const tabs = ["Overview", "Strengths", "Weaknesses", "EQ", "Careers"] as const;
type Tab = (typeof tabs)[number];

export default function PersonalityPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("Overview");
  const [scores, setScores] = useState<MBTIScores | null>(null);
  const [profile, setProfile] = useState<MBTIProfile | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("mbti_result");
    if (raw) {
      try {
        const parsed: MBTIScores = JSON.parse(raw);
        setScores(parsed);
        setProfile(getMBTIProfile(parsed.mbti));
      } catch {
        router.push("/test");
      }
    } else {
      router.push("/test");
    }
  }, [router]);

  if (!scores || !profile) {
    return (
      <>
        <Topbar title="AI Personality Report" />
        <div className="flex items-center justify-center h-64 text-text-muted">
          <div className="text-center">
            <div
              className="w-10 h-10 rounded-full border-2 animate-spin mx-auto mb-4"
              style={{ borderColor: "var(--brand-purple)", borderTopColor: "transparent" }}
            />
            <p className="text-sm">Loading your report…</p>
          </div>
        </div>
      </>
    );
  }

  const traitBars = getTraitBars(scores);

  const radarData = [
    { axis: traitBars[0].label, value: traitBars[0].value },
    { axis: traitBars[1].label, value: traitBars[1].value },
    { axis: traitBars[2].label, value: traitBars[2].value },
    { axis: traitBars[3].label, value: traitBars[3].value },
    { axis: profile.bigFive[0].trait, value: profile.bigFive[0].value },
    { axis: profile.bigFive[1].trait, value: profile.bigFive[1].value },
  ];

  return (
    <>
      <Topbar
        title="AI Personality Report"
        subtitle={`${profile.type} — ${profile.label}`}
      />

      <div className="p-5 md:p-8">
        {/* Header badge */}
        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center font-display font-extrabold text-lg text-white shrink-0"
            style={{ background: "var(--brand-gradient)" }}
          >
            {profile.type}
          </div>
          <div>
            <div className="font-display font-bold text-xl">
              {profile.type} <span className="text-gradient">{profile.label}</span>
            </div>
            <div className="text-sm text-text-muted italic">"{profile.tagline}"</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 mb-6 border-b border-border overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
                tab === t
                  ? "border-brand-purple text-text"
                  : "border-transparent text-text-muted hover:text-text"
              }`}
              style={tab === t ? { borderColor: "var(--brand-purple)" } : undefined}
            >
              {t}
            </button>
          ))}
        </div>

        {/* ── Overview ── */}
        {tab === "Overview" && (
          <div className="grid lg:grid-cols-2 gap-5">
            <div className="card p-6">
              <div className="font-display font-semibold mb-5">Personality Traits</div>
              <div className="space-y-4">
                {traitBars.map((t) => (
                  <div key={t.code}>
                    <div className="flex items-center justify-between mb-1.5 text-sm">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-bold"
                          style={{ background: "var(--surface-2)", color: "var(--brand-purple)" }}
                        >
                          {t.code}
                        </span>
                        <span className="text-text-muted">{t.label}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-text-faint text-xs">{t.opposite}</span>
                        <span className="font-semibold">{t.value}%</span>
                      </div>
                    </div>
                    <ProgressBar value={t.value} />
                  </div>
                ))}
              </div>

              <div className="font-display font-semibold mt-8 mb-5">Big Five Personality</div>
              <div className="space-y-4">
                {profile.bigFive.map((b) => (
                  <div key={b.trait}>
                    <div className="flex items-center justify-between mb-1.5 text-sm">
                      <span className="text-text-muted">{b.trait}</span>
                      <span className="font-semibold">{b.value}%</span>
                    </div>
                    <ProgressBar value={b.value} color={b.color} />
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6 flex flex-col">
              <div className="font-display font-semibold mb-4">Trait Radar</div>
              <div className="flex-1 min-h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} outerRadius="75%">
                    <PolarGrid stroke="var(--border)" />
                    <PolarAngleAxis
                      dataKey="axis"
                      tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                    />
                    <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                    <Radar
                      dataKey="value"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.35}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="card p-4 mt-2" style={{ background: "var(--surface-2)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-4 h-4 rounded text-[9px] flex items-center justify-center"
                    style={{ background: "var(--brand-gradient)" }}
                  >
                    ✦
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wide text-text-muted">
                    AI Summary
                  </div>
                </div>
                <p className="text-sm leading-relaxed">{profile.summary}</p>
              </div>
            </div>
          </div>
        )}

        {/* ── Strengths ── */}
        {tab === "Strengths" && (
          <div className="grid sm:grid-cols-2 gap-4">
            {profile.strengths.map((s) => (
              <div key={s.title} className="card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold"
                    style={{ background: "color-mix(in srgb, var(--success) 15%, transparent)", color: "var(--success)" }}
                  >
                    ✓
                  </span>
                  <div className="font-medium" style={{ color: "var(--success)" }}>
                    {s.title}
                  </div>
                </div>
                <p className="text-sm text-text-muted leading-relaxed pl-8">{s.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* ── Weaknesses ── */}
        {tab === "Weaknesses" && (
          <div className="grid sm:grid-cols-2 gap-4">
            {profile.weaknesses.map((w) => (
              <div key={w.title} className="card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold"
                    style={{ background: "color-mix(in srgb, var(--danger) 15%, transparent)", color: "var(--danger)" }}
                  >
                    ⚠
                  </span>
                  <div className="font-medium" style={{ color: "var(--danger)" }}>
                    {w.title}
                  </div>
                </div>
                <p className="text-sm text-text-muted leading-relaxed pl-8">{w.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* ── EQ ── */}
        {tab === "EQ" && (
          <div className="card p-6 max-w-lg">
            <div className="font-display font-semibold mb-5">Emotional Intelligence (EQ)</div>
            <p className="text-sm text-text-muted mb-6 leading-relaxed">
              Your EQ profile is estimated based on your {profile.type} personality traits and response patterns.
            </p>
            {profile.eq.map((eq) => (
              <div key={eq.label} className="mb-5">
                <div className="flex items-center justify-between mb-1.5 text-sm">
                  <span className="text-text-muted">{eq.label}</span>
                  <span className="font-semibold">{eq.value}%</span>
                </div>
                <ProgressBar value={eq.value} color="var(--cat-relationship)" />
              </div>
            ))}
            <div className="card p-4 mt-2" style={{ background: "var(--surface-2)" }}>
              <p className="text-xs text-text-muted leading-relaxed">
                EQ scores are derived from personality trait correlations. {profile.type} individuals typically show
                {profile.eq.find(e => e.label === "Empathy")!.value >= 70 ? " high empathy" : " strong self-regulation"} as their standout EQ trait.
              </p>
            </div>
          </div>
        )}

        {/* ── Careers ── */}
        {tab === "Careers" && (
          <div className="max-w-lg">
            <div className="card p-6">
              <div className="font-display font-semibold mb-2">Top Career Matches</div>
              <p className="text-sm text-text-muted mb-6">
                Based on your {profile.type} profile, these careers align most closely with your natural tendencies, strengths, and work style.
              </p>
              <div className="space-y-4">
                {profile.careers.map((c) => (
                  <div key={c.title} className="flex items-center gap-4">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0"
                      style={
                        c.rank === 1
                          ? { background: "var(--brand-gradient)", color: "white" }
                          : { background: "var(--surface-2)", color: "var(--text-faint)" }
                      }
                    >
                      {c.rank}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="font-medium">{c.title}</span>
                        <span className="font-semibold" style={{ color: "var(--brand-purple)" }}>
                          {c.match}%
                        </span>
                      </div>
                      <ProgressBar value={c.match} height={5} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
