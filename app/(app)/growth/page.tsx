"use client";

import { useState } from "react";
import { Check, Plus, X, Target, Flame, Trophy, Sliders } from "lucide-react";
import Topbar from "@/components/Topbar";
import { ProgressBar } from "@/components/ui";
import { useStore } from "@/lib/store";

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HABIT_COLORS = [
  { label: "Green", value: "var(--cat-growth)" },
  { label: "Blue", value: "var(--cat-career)" },
  { label: "Pink", value: "var(--brand-pink)" },
  { label: "Purple", value: "var(--brand-purple)" },
  { label: "Orange", value: "var(--warning)" },
];

const DAILY_CHALLENGES: Record<string, string[]> = {
  INTJ: ["Spend 25 min on your most strategic task", "Write down a long-term goal + next step", "Read 20 pages of a non-fiction book"],
  INTP: ["Explore one new concept deeply (no limits)", "Write a paragraph explaining a complex idea simply", "Try a new problem-solving approach"],
  ENTJ: ["Delegate one task to build leverage", "Set a 90-day bold goal and tell someone", "Spend 30 min planning next week"],
  ENTP: ["Debate a topic you believe in — play devil's advocate", "Start that side project you've been putting off", "Read about a field completely unrelated to yours"],
  INFJ: ["Journal about one thing you value deeply", "Reach out to one person you haven't spoken to in a while", "Spend 15 min in complete silence"],
  INFP: ["Create something — write, draw, or build anything", "Speak one truth you've been holding back", "Do one thing that aligns with your core values"],
  ENFJ: ["Encourage someone who needs it today", "Check on your own needs — say no to something", "Plan one shared activity with someone you care about"],
  ENFP: ["Complete ONE project from start to finish", "Have a real deep conversation — no small talk", "Channel enthusiasm into 1 focused task for 2h"],
  default: ["Log your mood for today", "Drink 8 glasses of water", "Take a 20-minute walk"],
};

export default function GrowthPage() {
  const { habits, goals, mbtiScores, xp, level, addHabit, removeHabit, toggleHabitDay, updateGoal, addGoal } = useStore();
  const mbtiType = mbtiScores?.mbti ?? "default";
  const challenges = DAILY_CHALLENGES[mbtiType] ?? DAILY_CHALLENGES.default;
  const todayChallenge = challenges[new Date().getDay() % challenges.length];

  const [showAddHabit, setShowAddHabit] = useState(false);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [newHabitColor, setNewHabitColor] = useState(HABIT_COLORS[0].value);
  const [newHabitDays, setNewHabitDays] = useState(5);
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [editingGoal, setEditingGoal] = useState<string | null>(null);

  function handleAddHabit() {
    if (!newHabitName.trim()) return;
    addHabit({ name: newHabitName.trim(), color: newHabitColor, daysTarget: newHabitDays });
    setNewHabitName("");
    setShowAddHabit(false);
  }

  function handleAddGoal() {
    if (!newGoalTitle.trim()) return;
    addGoal(newGoalTitle.trim());
    setNewGoalTitle("");
    setShowAddGoal(false);
  }

  const xpToNext = Math.pow(level, 2) * 500;
  const xpPct = Math.min(100, Math.round(((xp % xpToNext) / xpToNext) * 100));

  return (
    <>
      <Topbar title="Growth System" subtitle="Track your goals, habits, and daily progress" />

      <div className="p-5 md:p-8 max-w-2xl space-y-5">
        {/* XP / Level card */}
        <div className="card p-5 flex items-center gap-5">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-extrabold text-xl text-white shrink-0"
            style={{ background: "var(--brand-gradient)" }}
          >
            {level}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <div className="font-display font-semibold text-sm">Level {level}</div>
              <div className="text-xs text-text-muted">{xp.toLocaleString()} / {(xpToNext + (Math.pow(level - 1, 2) * 500)).toLocaleString()} XP</div>
            </div>
            <ProgressBar value={xpPct} color="var(--brand-gradient)" height={7} />
            <div className="text-[11px] text-text-faint mt-1.5 flex items-center gap-1">
              <Trophy size={11} /> {xpToNext - (xp % xpToNext)} XP to Level {level + 1}
            </div>
          </div>
        </div>

        {/* Today's Challenge */}
        <div className="card p-5 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05]" style={{ background: "var(--brand-gradient)" }} />
          <div className="relative flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 mt-0.5" style={{ background: "var(--brand-gradient)" }}>
              ⚡
            </div>
            <div>
              <div className="font-display font-semibold text-sm mb-1 flex items-center gap-2">
                Today's Challenge
                {mbtiScores && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold"
                    style={{ background: "color-mix(in srgb, var(--brand-purple) 15%, transparent)", color: "var(--brand-purple)" }}>
                    For {mbtiType}
                  </span>
                )}
              </div>
              <p className="text-sm text-text-muted">{todayChallenge}</p>
              <button className="btn-primary text-xs px-4 py-1.5 mt-3 inline-flex items-center gap-1.5">
                <Check size={12} /> Mark Complete +100 XP
              </button>
            </div>
          </div>
        </div>

        {/* Goals */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target size={16} style={{ color: "var(--cat-growth)" }} />
              <span className="font-display font-semibold text-sm">Goals</span>
            </div>
            <button
              onClick={() => setShowAddGoal(!showAddGoal)}
              className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1"
            >
              <Plus size={12} /> Add Goal
            </button>
          </div>

          {showAddGoal && (
            <div className="mb-4 p-4 rounded-xl border border-border" style={{ background: "var(--surface-2)" }}>
              <input
                autoFocus
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddGoal()}
                placeholder="e.g. Learn TypeScript in 30 days"
                className="w-full bg-transparent border-b border-border pb-2 text-sm outline-none mb-3"
              />
              <div className="flex gap-2">
                <button onClick={handleAddGoal} className="btn-primary text-xs px-4 py-1.5">Add</button>
                <button onClick={() => setShowAddGoal(false)} className="btn-secondary text-xs px-3 py-1.5">Cancel</button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {goals.map((g) => (
              <div key={g.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium truncate flex-1 mr-2">{g.title}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold" style={{ color: "var(--cat-growth)" }}>{g.progress}%</span>
                    <button
                      onClick={() => setEditingGoal(editingGoal === g.id ? null : g.id)}
                      className="text-text-faint hover:text-text-muted transition-colors"
                    >
                      <Sliders size={12} />
                    </button>
                  </div>
                </div>
                <ProgressBar value={g.progress} color="var(--cat-growth)" height={6} />
                {editingGoal === g.id && (
                  <div className="mt-2">
                    <input
                      type="range"
                      min={0} max={100}
                      value={g.progress}
                      onChange={(e) => updateGoal(g.id, Number(e.target.value))}
                      className="w-full accent-purple-500"
                    />
                    <div className="text-[10px] text-text-faint text-center">{g.progress}% complete</div>
                  </div>
                )}
              </div>
            ))}
            {goals.length === 0 && (
              <div className="text-center py-4 text-sm text-text-faint">No goals yet. Add your first goal above!</div>
            )}
          </div>
        </div>

        {/* Habit Tracker */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Flame size={16} style={{ color: "var(--warning)" }} />
              <span className="font-display font-semibold text-sm">Habit Tracker</span>
            </div>
            <button
              onClick={() => setShowAddHabit(!showAddHabit)}
              className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1"
            >
              <Plus size={12} /> Add Habit
            </button>
          </div>

          {/* Add Habit form */}
          {showAddHabit && (
            <div className="mb-4 p-4 rounded-xl border border-border space-y-3" style={{ background: "var(--surface-2)" }}>
              <input
                autoFocus
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                placeholder="Habit name (e.g. Read 30 min)"
                className="w-full bg-transparent border-b border-border pb-2 text-sm outline-none"
              />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-text-muted">Color:</span>
                {HABIT_COLORS.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setNewHabitColor(c.value)}
                    className="w-6 h-6 rounded-full transition-transform"
                    style={{
                      background: c.value,
                      outline: newHabitColor === c.value ? `2px solid ${c.value}` : "none",
                      outlineOffset: 2,
                      transform: newHabitColor === c.value ? "scale(1.2)" : "scale(1)",
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-text-muted shrink-0">Target: {newHabitDays}/week</span>
                <input
                  type="range" min={1} max={7} value={newHabitDays}
                  onChange={(e) => setNewHabitDays(Number(e.target.value))}
                  className="flex-1 accent-purple-500"
                />
              </div>
              <div className="flex gap-2">
                <button onClick={handleAddHabit} className="btn-primary text-xs px-4 py-1.5">Add Habit</button>
                <button onClick={() => setShowAddHabit(false)} className="btn-secondary text-xs px-3 py-1.5">Cancel</button>
              </div>
            </div>
          )}

          {/* Day headers */}
          <div className="flex items-center gap-1 mb-3 pl-[130px]">
            {DAY_LABELS.map((d) => (
              <div key={d} className="flex-1 text-center text-[10px] text-text-faint font-medium">{d}</div>
            ))}
          </div>

          <div className="space-y-3">
            {habits.map((h) => {
              const doneDays = h.doneThisWeek.filter(Boolean).length;
              return (
                <div key={h.id} className="flex items-center gap-2">
                  <div className="w-[130px] shrink-0 flex items-center gap-2 pr-2">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: h.color }} />
                    <span className="text-xs truncate text-text-muted">{h.name}</span>
                    <button
                      onClick={() => removeHabit(h.id)}
                      className="ml-auto shrink-0 text-text-faint hover:text-text-muted transition-colors"
                    >
                      <X size={10} />
                    </button>
                  </div>
                  <div className="flex-1 flex items-center gap-1">
                    {h.doneThisWeek.map((done, di) => (
                      <button
                        key={di}
                        onClick={() => toggleHabitDay(h.id, di)}
                        className="flex-1 h-7 rounded-lg flex items-center justify-center transition-all"
                        style={{
                          background: done ? h.color : "var(--surface-2)",
                          border: done ? "none" : "1px solid var(--border)",
                        }}
                      >
                        {done && <Check size={11} className="text-white" />}
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] text-text-faint w-8 text-right shrink-0">{doneDays}/{h.daysTarget}</span>
                </div>
              );
            })}
            {habits.length === 0 && (
              <div className="text-center py-4 text-sm text-text-faint">Add your first habit to start tracking!</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
