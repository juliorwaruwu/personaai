"use client";

import { useState } from "react";
import { Heart, Check, ChevronDown, Info } from "lucide-react";
import Topbar from "@/components/Topbar";
import { ProgressBar } from "@/components/ui";
import { useStore } from "@/lib/store";
import { getMBTIProfile, type MBTIType } from "@/lib/mbti-engine";

const ALL_TYPES: MBTIType[] = [
  "INTJ","INTP","ENTJ","ENTP",
  "INFJ","INFP","ENFJ","ENFP",
  "ISTJ","ISFJ","ESTJ","ESFJ",
  "ISTP","ISFP","ESTP","ESFP",
];

// ─── Dimension score + reason generator ──────────────────────────────────────
interface DimAnalysis {
  dimension: string;
  label: string;
  score: number;
  reason: string;
}

function analyzeDimensions(
  a: string[],
  b: string[],
  mode: "love" | "friend" | "work"
): { dims: DimAnalysis[]; bonus: number; bonusReason: string | null } {
  const dims: DimAnalysis[] = [];
  let bonus = 0;
  let bonusReason: string | null = null;

  // E/I
  const eiMatch = a[0] === b[0];
  let eiScore: number;
  let eiReason: string;
  if (eiMatch) {
    eiScore = a[0] === "I" ? 82 : 78;
    eiReason = a[0] === "I"
      ? "Both introverts — you instinctively respect each other's need for space and depth. No pressure to perform, just genuine connection."
      : "Both extroverts — shared energy makes social experiences exciting. You'll rarely run out of things to do or people to meet together.";
  } else {
    if (mode === "love") {
      eiScore = 88;
      eiReason = a[0] === "E"
        ? "You bring social energy and spontaneity; they bring reflection and depth. This contrast creates a beautifully balanced dynamic."
        : "They ignite the world around you; you ground and deepen it. Classic introvert-extrovert chemistry that works remarkably well.";
    } else if (mode === "work") {
      eiScore = 75;
      eiReason = "One drives external communication and networking; the other handles focused, deep thinking. A powerful combination in any team.";
    } else {
      eiScore = 72;
      eiReason = "Different social energies balance each other — one initiates, one deepens. You'll bring out sides of each other you didn't know you had.";
    }
  }
  dims.push({ dimension: "E/I", label: "Energy Orientation", score: eiScore, reason: eiReason });

  // S/N
  const snMatch = a[1] === b[1];
  let snScore: number;
  let snReason: string;
  if (snMatch) {
    snScore = a[1] === "S" ? 80 : 85;
    snReason = a[1] === "S"
      ? "Both grounded in concrete reality — practical, reliable, and aligned on what actually matters. You make decisions the same way."
      : "Both intuitive — you connect on a level most people never reach. Ideas, patterns, and possibilities flow freely between you.";
  } else {
    if (mode === "work") {
      snScore = 90;
      snReason = "One sees the concrete details and execution; the other sees the big picture and strategy. This is one of the most powerful combinations in professional settings.";
    } else {
      snScore = 68;
      snReason = "One brings imaginative vision, the other brings practical execution. Requires effort but creates ideas that actually get done.";
    }
  }
  dims.push({ dimension: "S/N", label: "Information Style", score: snScore, reason: snReason });

  // T/F
  const tfMatch = a[2] === b[2];
  let tfScore: number;
  let tfReason: string;
  if (tfMatch) {
    if (mode === "love") {
      tfScore = a[2] === "T" ? 70 : 84;
      tfReason = a[2] === "T"
        ? "Both thinkers — decisions are logical, fair, and free from unnecessary emotional friction. You respect each other's directness."
        : "Both feelers — deep empathy and emotional attunement create a warm, nurturing bond. You truly understand each other.";
    } else {
      tfScore = a[2] === "T" ? 82 : 80;
      tfReason = a[2] === "T"
        ? "Both analytical — objective, efficient decisions with minimal emotional friction. Teams and friendships benefit from this clarity."
        : "Both empathetic — high emotional intelligence creates strong trust and genuine care for each other's wellbeing.";
    }
  } else {
    if (mode === "love") {
      tfScore = 90;
      tfReason = "One leads with logic, the other with heart — this is the classic complement that makes relationships whole. You fill each other's blind spots beautifully.";
    } else if (mode === "work") {
      tfScore = 85;
      tfReason = "One brings objective analysis and systems thinking; the other brings emotional intelligence and team cohesion. Exceptional balance.";
    } else {
      tfScore = 78;
      tfReason = "One challenges with logic, the other brings emotional depth. Your conversations will be both intellectually rich and personally meaningful.";
    }
  }
  dims.push({ dimension: "T/F", label: "Decision Making", score: tfScore, reason: tfReason });

  // J/P
  const jpMatch = a[3] === b[3];
  let jpScore: number;
  let jpReason: string;
  if (jpMatch) {
    jpScore = a[3] === "J" ? 82 : 79;
    jpReason = a[3] === "J"
      ? "Both planners — structure, reliability, and shared goals feel natural. You build systems together and follow through on commitments."
      : "Both adaptable — spontaneity, flexibility, and going with the flow creates an energetic, adventurous dynamic together.";
  } else {
    if (mode === "love") {
      jpScore = 76;
      jpReason = "One plans and creates security; the other brings surprise and spontaneity. The tension is productive — you keep each other from going too far in either direction.";
    } else if (mode === "work") {
      jpScore = 83;
      jpReason = "One sets timelines and systems; the other adapts and improvises when reality changes. A reliable and resilient project team.";
    } else {
      jpScore = 74;
      jpReason = "One brings structure to shared activities; the other keeps things fun and flexible. With communication, this balance is genuinely satisfying.";
    }
  }
  dims.push({ dimension: "J/P", label: "Lifestyle Preference", score: jpScore, reason: jpReason });

  // Classic pairing bonus
  const typeA = `${a[0]}${a[1]}${a[2]}${a[3]}` as MBTIType;
  const typeB = `${b[0]}${b[1]}${b[2]}${b[3]}` as MBTIType;
  const classicPairs: [string, string][] = [
    ["INTJ","ENFP"],["INTP","ENTJ"],["INFJ","ENFP"],["INFP","ENFJ"],
    ["ISTJ","ESFP"],["ISFJ","ESTP"],["ESTJ","INFP"],["ESFJ","INTJ"],
    ["ENTP","INFJ"],["ENTJ","INFP"],
  ];
  for (const [x, y] of classicPairs) {
    if ((typeA === x && typeB === y) || (typeA === y && typeB === x)) {
      bonus = 10;
      bonusReason = "Classic Golden Pair — this combination appears consistently in compatibility research as one of the most naturally balanced pairings.";
      break;
    }
  }

  return { dims, bonus, bonusReason };
}

function computeCompatibility(
  typeA: MBTIType,
  typeB: MBTIType,
  mode: "love" | "friend" | "work"
): { score: number; dims: DimAnalysis[]; bonusReason: string | null } {
  const a = typeA.split("");
  const b = typeB.split("");
  const { dims, bonus, bonusReason } = analyzeDimensions(a, b, mode);
  const baseScore = Math.round(dims.reduce((s, d) => s + d.score, 0) / dims.length);
  const score = Math.min(98, Math.max(35, baseScore + bonus));
  return { score, dims, bonusReason };
}

const SCORE_LABEL = (s: number) =>
  s >= 90 ? "Exceptional Match" :
  s >= 80 ? "Great Match" :
  s >= 68 ? "Good Match" :
  s >= 55 ? "Moderate Match" : "Challenging — but growth-oriented";

const SCORE_COLOR = (s: number) =>
  s >= 90 ? "var(--success)" :
  s >= 80 ? "var(--cat-growth)" :
  s >= 68 ? "var(--cat-career)" :
  s >= 55 ? "var(--warning)" : "#f43f5e";

export default function CompatibilityPage() {
  const { mbtiScores } = useStore();
  const userType = (mbtiScores?.mbti ?? "INTJ") as MBTIType;
  const userProfile = getMBTIProfile(userType);

  const [partnerType, setPartnerType] = useState<MBTIType>("ENFP");
  const [mode, setMode] = useState<"love" | "friend" | "work">("love");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const [expandedDim, setExpandedDim] = useState<string | null>(null);

  const { score, dims, bonusReason } = computeCompatibility(userType, partnerType, mode);
  const partnerProfile = getMBTIProfile(partnerType);

  const chartData = ALL_TYPES.map((t) => ({
    type: t,
    ...computeCompatibility(userType, t, mode),
    label: getMBTIProfile(t).label,
  })).sort((a, b) => b.score - a.score);

  return (
    <>
      <Topbar title="Compatibility Analyzer" subtitle="How your personality matches with others" />

      <div className="p-5 md:p-8 max-w-lg space-y-5">
        {/* Mode tabs */}
        <div className="flex gap-2">
          {(["love", "friend", "work"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all border capitalize ${
                mode === m ? "text-white border-transparent" : "border-border text-text-muted hover:border-border-strong"
              }`}
              style={mode === m ? { background: "var(--brand-gradient)" } : { background: "var(--surface-2)" }}
            >
              {m === "love" ? "❤️ Love" : m === "friend" ? "👥 Friendship" : "💼 Work"}
            </button>
          ))}
        </div>

        {/* Main card */}
        <div className="card p-6">
          <div className="flex items-center justify-center gap-6 mb-7">
            {/* You */}
            <div className="text-center">
              <div className="w-14 h-14 rounded-full mx-auto mb-2 flex items-center justify-center font-display font-bold text-lg text-white"
                style={{ background: "var(--brand-gradient)" }}>
                {userType.charAt(0)}
              </div>
              <div className="text-sm font-bold">{userType}</div>
              <div className="text-xs text-text-muted">{userProfile.label}</div>
              <div className="text-[10px] text-text-faint mt-0.5">You</div>
            </div>

            {/* Heart icon */}
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: "color-mix(in srgb, var(--brand-pink) 18%, transparent)" }}>
              <Heart size={18} style={{ color: "var(--brand-pink)" }} fill="var(--brand-pink)" />
            </div>

            {/* Partner selector */}
            <div className="text-center relative">
              <div className="w-14 h-14 rounded-full mx-auto mb-2 flex items-center justify-center font-display font-bold text-lg text-white cursor-pointer"
                style={{ background: "var(--cat-career)" }}
                onClick={() => setDropdownOpen(!dropdownOpen)}>
                {partnerType.charAt(0)}
              </div>
              <button onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 text-sm font-bold mx-auto">
                {partnerType} <ChevronDown size={12} />
              </button>
              <div className="text-xs text-text-muted">{partnerProfile.label}</div>
              <div className="text-[10px] text-text-faint mt-0.5">Partner</div>

              {dropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 rounded-xl border border-border shadow-2xl z-20 grid grid-cols-4 gap-1 p-2"
                  style={{ background: "var(--surface)" }}>
                  {ALL_TYPES.map((t) => (
                    <button key={t}
                      onClick={() => { setPartnerType(t); setDropdownOpen(false); }}
                      className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${t === partnerType ? "text-white" : "text-text-muted hover:text-text hover:bg-surface-2"}`}
                      style={t === partnerType ? { background: "var(--brand-gradient)" } : undefined}>
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Score */}
          <div className="text-center mb-1">
            <span className="font-display font-extrabold text-5xl" style={{ color: SCORE_COLOR(score) }}>
              {score}%
            </span>
          </div>
          <div className="text-center text-sm font-bold mb-0.5" style={{ color: SCORE_COLOR(score) }}>
            {SCORE_LABEL(score)}
          </div>
          <div className="text-center text-xs text-text-faint mb-5">
            {userType} × {partnerType} · {mode === "love" ? "Romantic" : mode === "friend" ? "Friendship" : "Work"} Compatibility
          </div>
          <ProgressBar value={score} height={10} color={SCORE_COLOR(score)} />

          {/* Bonus badge */}
          {bonusReason && (
            <div className="mt-4 flex items-start gap-2 p-3 rounded-xl"
              style={{ background: "color-mix(in srgb, var(--success) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--success) 20%, transparent)" }}>
              <span className="text-base shrink-0">✨</span>
              <p className="text-xs text-text-muted leading-relaxed">{bonusReason}</p>
            </div>
          )}
        </div>

        {/* Dimension breakdown — WHY THIS WORKS */}
        <div className="card p-5">
          <div className="font-display font-semibold text-sm mb-4 flex items-center gap-2">
            <Info size={14} style={{ color: "var(--brand-purple)" }} />
            Dimension Analysis — Why This Works
          </div>
          <div className="space-y-3">
            {dims.map((d) => (
              <div key={d.dimension}>
                <button
                  onClick={() => setExpandedDim(expandedDim === d.dimension ? null : d.dimension)}
                  className="w-full"
                >
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-[11px] font-bold w-8 shrink-0" style={{ color: SCORE_COLOR(d.score) }}>
                      {d.dimension}
                    </span>
                    <div className="flex-1">
                      <ProgressBar value={d.score} height={5} color={SCORE_COLOR(d.score)} />
                    </div>
                    <span className="text-xs font-bold w-8 text-right shrink-0" style={{ color: SCORE_COLOR(d.score) }}>
                      {d.score}%
                    </span>
                    <span className="text-[10px] text-text-faint shrink-0">
                      {expandedDim === d.dimension ? "▲" : "▼"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pl-8 text-[10px] text-text-faint mb-0.5">
                    <span>{d.label}</span>
                    <span>{SCORE_LABEL(d.score)}</span>
                  </div>
                </button>
                {expandedDim === d.dimension && (
                  <div className="mt-2 pl-8">
                    <p className="text-xs text-text-muted leading-relaxed p-3 rounded-xl"
                      style={{ background: "var(--surface-2)" }}>
                      {d.reason}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Full chart */}
        <button
          onClick={() => setShowChart(!showChart)}
          className="btn-secondary w-full text-sm"
        >
          {showChart ? "Hide Full Chart" : `Show All 16 Types — ${mode === "love" ? "Love" : mode === "friend" ? "Friendship" : "Work"}`}
        </button>

        {showChart && (
          <div className="card p-5">
            <div className="font-display font-semibold text-sm mb-4">
              {userType} vs All Types
            </div>
            <div className="space-y-2.5">
              {chartData.map((d) => (
                <div key={d.type} className="flex items-center gap-3">
                  <span className={`text-xs font-bold w-10 shrink-0 py-0.5 rounded text-center ${d.type === userType ? "opacity-40" : ""}`}
                    style={{
                      background: `color-mix(in srgb, ${SCORE_COLOR(d.score)} 15%, transparent)`,
                      color: SCORE_COLOR(d.score),
                    }}>
                    {d.type}
                  </span>
                  <div className="flex-1">
                    <ProgressBar value={d.score} height={5} color={SCORE_COLOR(d.score)} />
                  </div>
                  <span className="text-xs font-bold w-8 text-right shrink-0" style={{ color: SCORE_COLOR(d.score) }}>
                    {d.score}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
