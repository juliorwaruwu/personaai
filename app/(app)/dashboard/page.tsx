"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ClipboardList, Briefcase, Heart, Users,
  Flame, Target, Zap, Brain, TrendingUp, Sparkles,
} from "lucide-react";
import Topbar from "@/components/Topbar";
import { ProgressBar, TraitBar } from "@/components/ui";
import { useStore } from "@/lib/store";
import { getMBTIProfile, getTraitBars } from "@/lib/mbti-engine";

const quickActions = [
  { href: "/test", label: "MBTI Test", icon: ClipboardList, color: "var(--cat-self)" },
  { href: "/career", label: "Career", icon: Briefcase, color: "var(--cat-career)" },
  { href: "/compatibility", label: "Relationship", icon: Heart, color: "var(--cat-relationship)" },
  { href: "/community", label: "Community", icon: Users, color: "var(--cat-community)" },
  { href: "/growth", label: "Growth", icon: TrendingUp, color: "var(--cat-growth)" },
  { href: "/coach", label: "AI Coach", icon: Brain, color: "var(--brand-purple)" },
  { href: "/content", label: "Content", icon: Sparkles, color: "var(--cat-content)" },
];

const AI_INSIGHTS: Record<string, string[]> = {
  INTJ: ["Your strategic nature thrives with deep-work sessions. Block 2–3 hour focus windows today.", "Review one long-term goal and break it into this week's next step."],
  INTP: ["Feed your curiosity — pick one concept to explore deeply today.", "Try explaining a complex idea simply. It reveals hidden gaps in your thinking."],
  ENTJ: ["Delegate one task today to build leadership leverage.", "Set a bold 90-day goal and share it with someone who'll hold you accountable."],
  ENTP: ["Your best ideas come from collisions. Have a debate or brainstorm session today.", "Pick one rabbit hole and go deep — avoid spreading thin."],
  INFJ: ["Write down one intention that aligns with your deeper values today.", "Schedule a check-in with someone you care about — your empathy is your superpower."],
  INFP: ["Create something today — even just a few lines of writing or a sketch.", "Your authenticity matters. Speak one truth you've been holding back."],
  ENFJ: ["Inspire someone today — share a resource, idea, or word of encouragement.", "Check on your own needs too — your wellbeing enables your impact."],
  ENFP: ["Channel your enthusiasm into one project today. Completion builds momentum.", "Have a real conversation — not small talk. You thrive on depth."],
  ISTJ: ["Work through your highest-priority task first — your discipline makes it happen.", "Review and tighten one system or process that's been feeling loose."],
  ISFJ: ["Take care of yourself first today — you can't pour from an empty cup.", "Show gratitude to someone who usually goes unnoticed."],
  ESTJ: ["Lead by example today — your consistency sets the standard.", "Challenge one assumption in your current plan to make it stronger."],
  ESFJ: ["Plan a shared activity — your relational energy lifts everyone.", "Check in on a friend who's been quiet lately."],
  ISTP: ["Tackle a hands-on problem today — your practical genius shines in action.", "Question one process: is there a faster, cleaner way?"],
  ISFP: ["Create or appreciate beauty today — music, art, nature, whatever moves you.", "Trust your instincts in one decision you've been overthinking."],
  ESTP: ["Make the move you've been hesitating on — your boldness pays off.", "Read the room today and use your social intelligence to solve a real problem."],
  ESFP: ["Bring energy to someone who needs it — your presence is a gift.", "Capture this moment — live it fully, not just for the audience."],
};

export default function DashboardPage() {
  const { mbtiScores, xp, level, streakDays, streakLog, goals, logToday, settings } = useStore();
  const profile = mbtiScores ? getMBTIProfile(mbtiScores.mbti) : null;
  const traitBars = mbtiScores ? getTraitBars(mbtiScores) : null;
  const [xpAnim, setXpAnim] = useState(0);
  const [todayLogged, setTodayLogged] = useState(false);

  const xpToNext = Math.pow(level, 2) * 500;
  const xpPct = Math.min(100, Math.round(((xp % xpToNext) / xpToNext) * 100));

  const today = new Date().toISOString().split("T")[0];
  const insightKey = mbtiScores?.mbti ?? "INTJ";
  const insights = AI_INSIGHTS[insightKey] ?? AI_INSIGHTS.INTJ;
  const todayInsight = insights[new Date().getDay() % insights.length];

  useEffect(() => {
    setTodayLogged(streakLog.includes(today));
    // Animate XP bar
    const timer = setTimeout(() => setXpAnim(xpPct), 300);
    return () => clearTimeout(timer);
  }, [xpPct, streakLog, today]);

  function handleLogToday() {
    logToday();
    setTodayLogged(true);
  }

  // Build last 7 days streak
  const last7: { label: string; done: boolean }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    last7.push({
      label: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][d.getDay()],
      done: streakLog.includes(d.toISOString().split("T")[0]),
    });
  }

  return (
    <>
      <Topbar
        title={`Welcome back, ${settings.name} 👋`}
        subtitle="Here's your personality snapshot for today."
      />

      <div className="p-5 md:p-8 grid lg:grid-cols-3 gap-5">
        {/* Personality card */}
        <div className="card p-6 lg:col-span-1 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05]" style={{ background: "var(--brand-gradient)" }} />
          <div className="relative">
            <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Your Personality</div>
            {mbtiScores && profile ? (
              <>
                <div className="font-display font-extrabold text-3xl text-gradient mb-0.5">{mbtiScores.mbti}</div>
                <div className="text-text-muted text-sm mb-5">{profile.label}</div>
              </>
            ) : (
              <>
                <div className="font-display font-extrabold text-2xl text-text-muted mb-1">Not tested yet</div>
                <div className="text-text-faint text-sm mb-5">Take the MBTI test to unlock your profile</div>
              </>
            )}

            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-text-muted">Level {level}</span>
              <span className="font-semibold text-xs" style={{ color: "var(--cat-growth)" }}>{xp.toLocaleString()} XP</span>
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "var(--surface-2)" }}>
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${xpAnim}%`, background: "var(--brand-gradient)" }}
              />
            </div>
            <div className="text-[11px] text-text-faint mt-1">
              {xpToNext - (xp % xpToNext)} XP to Level {level + 1}
            </div>

            <Link href="/personality" className="btn-primary w-full text-center mt-5 block text-sm">
              {mbtiScores ? "View Full Report" : "Take Free Test"}
            </Link>
          </div>
        </div>

        {/* Quick actions */}
        <div className="card p-6 lg:col-span-2">
          <div className="font-display font-semibold mb-4">Quick Actions</div>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {quickActions.map(({ href, label, icon: Icon, color }) => (
              <Link
                key={href}
                href={href}
                className="card card-hover flex flex-col items-center gap-1.5 py-4 px-1 text-center"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `color-mix(in srgb, ${color} 18%, transparent)` }}
                >
                  <Icon size={16} style={{ color }} />
                </div>
                <span className="text-[10px] font-medium text-text-muted leading-tight">{label}</span>
              </Link>
            ))}
          </div>

          {traitBars && (
            <>
              <div className="font-display font-semibold mt-6 mb-4">Trait Breakdown</div>
              <div className="space-y-3.5">
                {traitBars.map((t) => (
                  <TraitBar key={t.code} code={t.code} label={t.label} value={t.value} />
                ))}
              </div>
            </>
          )}

          {!traitBars && (
            <div className="mt-6 p-5 rounded-xl border border-dashed border-border text-center">
              <div className="text-text-muted text-sm mb-3">Your personality traits will appear here after you take the MBTI test.</div>
              <Link href="/test" className="btn-primary text-sm inline-block px-5 py-2">Take Test Now</Link>
            </div>
          )}
        </div>

        {/* Today's AI Insight */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs" style={{ background: "var(--brand-gradient)" }}>✦</div>
            <span className="font-display font-semibold text-sm">Today's AI Insight</span>
            {mbtiScores && (
              <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full font-medium"
                style={{ background: "color-mix(in srgb, var(--brand-purple) 15%, transparent)", color: "var(--brand-purple)" }}>
                For {mbtiScores.mbti}
              </span>
            )}
          </div>
          <p className="text-sm text-text-muted leading-relaxed">{todayInsight}</p>
        </div>

        {/* Daily Streak */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Flame size={16} style={{ color: "var(--warning)" }} />
            <span className="font-display font-semibold text-sm">Daily Streak</span>
          </div>
          <div className="font-display font-extrabold text-3xl mb-1">{streakDays} days</div>
          <div className="flex items-center justify-between mt-3 mb-3">
            {last7.map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-text-faint">{d.label}</span>
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{
                    background: d.done ? "var(--cat-growth)" : "var(--surface-2)",
                    border: d.done ? "none" : "1px solid var(--border-strong)",
                  }}
                >
                  {d.done && <span className="text-white text-[10px]">✓</span>}
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={handleLogToday}
            disabled={todayLogged}
            className="btn-primary w-full text-xs py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: todayLogged ? "var(--surface-2)" : undefined, color: todayLogged ? "var(--text-muted)" : undefined }}
          >
            {todayLogged ? "✓ Logged Today" : "Log Today +50 XP"}
          </button>
        </div>

        {/* Goals */}
        {goals.length > 0 && (
          <div className="card p-5 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Target size={16} style={{ color: "var(--cat-growth)" }} />
              <span className="font-display font-semibold text-sm">Your Goals</span>
              <Link href="/growth" className="ml-auto text-xs text-text-muted hover:text-text transition-colors">View all →</Link>
            </div>
            <div className="space-y-4">
              {goals.slice(0, 2).map((g) => (
                <div key={g.id}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-text-muted truncate">{g.title}</span>
                    <span className="font-semibold shrink-0 ml-2" style={{ color: "var(--cat-growth)" }}>{g.progress}%</span>
                  </div>
                  <ProgressBar value={g.progress} color="var(--cat-growth)" height={5} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Continue Test / Resume */}
        <div className="card p-5 lg:col-span-1">
          <div className="font-display font-semibold mb-2 text-sm flex items-center gap-2">
            <Zap size={15} style={{ color: "var(--brand-purple)" }} />
            {mbtiScores ? "Explore More" : "Get Started"}
          </div>
          <p className="text-sm text-text-muted mb-4 leading-relaxed">
            {mbtiScores
              ? `Your ${mbtiScores.mbti} profile unlocks personalized career paths, compatibility scores, and AI coaching tailored just for you.`
              : "Answer 40 carefully crafted questions to discover your MBTI personality type and unlock your full AI profile."}
          </p>
          <Link href="/test" className="btn-secondary text-sm inline-block px-4 py-2">
            {mbtiScores ? "Re-take Test" : "Start Free Test"}
          </Link>
        </div>
      </div>
    </>
  );
}
