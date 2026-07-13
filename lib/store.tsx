// ─────────────────────────────────────────────────────────────────────────────
// Global App Store — localStorage-backed state for PersonaAI
// ─────────────────────────────────────────────────────────────────────────────
"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { MBTIScores, MBTIType } from "./mbti-engine";
import { getMBTIProfile } from "./mbti-engine";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Habit {
  id: string;
  name: string;
  color: string;
  daysTarget: number; // out of 7
  doneThisWeek: boolean[];
}

export interface Goal {
  id: string;
  title: string;
  progress: number; // 0-100
}

export interface AppSettings {
  notifications: boolean;
  emailUpdates: boolean;
  publicProfile: boolean;
  shareData: boolean;
  reducedMotion: boolean;
  accentColor: "purple" | "pink" | "blue" | "green";
  name: string;
  bio: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  type: "result" | "streak" | "community" | "coach";
}

export interface AppState {
  mbtiScores: MBTIScores | null;
  xp: number;
  level: number;
  streakDays: number;
  streakLog: string[]; // array of date strings "YYYY-MM-DD"
  habits: Habit[];
  goals: Goal[];
  settings: AppSettings;
  notifications: Notification[];
  timelineHistory: Array<{ date: string; type: MBTIType; label: string }>;
}

export interface AppActions {
  setMBTIScores: (s: MBTIScores) => void;
  addXP: (amount: number) => void;
  logToday: () => void;
  addHabit: (h: Omit<Habit, "id" | "doneThisWeek">) => void;
  removeHabit: (id: string) => void;
  toggleHabitDay: (id: string, dayIndex: number) => void;
  updateGoal: (id: string, progress: number) => void;
  addGoal: (title: string) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  clearTestResult: () => void;
}

// ─── Defaults ────────────────────────────────────────────────────────────────

const DEFAULT_SETTINGS: AppSettings = {
  notifications: true,
  emailUpdates: false,
  publicProfile: true,
  shareData: false,
  reducedMotion: false,
  accentColor: "purple",
  name: "Julior",
  bio: "",
};

const LEVEL_THRESHOLDS = [0, 500, 1200, 2300, 4000, 6500, 10000, 15000, 22000, 32000, 50000];

function xpToLevel(xp: number) {
  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1;
    else break;
  }
  return level;
}

export function xpForLevel(level: number) {
  return LEVEL_THRESHOLDS[Math.min(level - 1, LEVEL_THRESHOLDS.length - 1)];
}

export function xpForNextLevel(level: number) {
  return LEVEL_THRESHOLDS[Math.min(level, LEVEL_THRESHOLDS.length - 1)];
}

// Compute streak from a log of "YYYY-MM-DD" date strings
export function computeStreak(log: string[]): number {
  if (log.length === 0) return 0;
  const set = new Set(log);
  let streak = 0;
  const check = new Date();
  // Allow today OR yesterday as the most recent entry (don't break streak at midnight)
  const todayKey = check.toISOString().split("T")[0];
  const yesterdayCheck = new Date(check);
  yesterdayCheck.setDate(yesterdayCheck.getDate() - 1);
  const yesterdayKey = yesterdayCheck.toISOString().split("T")[0];
  if (!set.has(todayKey) && !set.has(yesterdayKey)) return 0;
  // Count backward from today
  while (true) {
    const key = check.toISOString().split("T")[0];
    if (set.has(key)) {
      streak++;
      check.setDate(check.getDate() - 1);
    } else break;
  }
  return streak;
}

// Generate log of past N consecutive days ending yesterday (for demo initial state)
function buildInitialStreakLog(days: number): string[] {
  const log: string[] = [];
  for (let i = days; i >= 1; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    log.push(d.toISOString().split("T")[0]);
  }
  return log;
}

const DEFAULT_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "Test Complete! 🎉",
    body: "You completed the MBTI test. View your full personality report.",
    time: "Just now",
    read: false,
    type: "result",
  },
  {
    id: "n2",
    title: "17-Day Streak 🔥",
    body: "You're on fire! Keep logging daily to maintain your streak.",
    time: "1h ago",
    read: false,
    type: "streak",
  },
  {
    id: "n3",
    title: "New Community Post",
    body: "Alex Chen posted in INTJ Community: How do you deal with overthinking?",
    time: "2h ago",
    read: true,
    type: "community",
  },
];

const DEFAULT_HABITS: Habit[] = [
  { id: "h1", name: "Coding Practice", color: "var(--cat-growth)", daysTarget: 5, doneThisWeek: [true, true, true, true, false, false, false] },
  { id: "h2", name: "Read Book", color: "var(--cat-career)", daysTarget: 4, doneThisWeek: [true, true, true, false, false, false, false] },
  { id: "h3", name: "Exercise", color: "var(--brand-pink)", daysTarget: 3, doneThisWeek: [true, true, false, false, false, false, false] },
];

const DEFAULT_GOALS: Goal[] = [
  { id: "g1", title: "Become Backend Engineer", progress: 75 },
  { id: "g2", title: "Read 12 Books This Year", progress: 42 },
];

// ─── Context ──────────────────────────────────────────────────────────────────

const StoreContext = createContext<(AppState & AppActions) | null>(null);

function buildFreshState(mbtiScores: AppState["mbtiScores"] = null): AppState {
  // Build 17-day log so the displayed "17-day streak" is consistent with the actual log
  const streakLog = buildInitialStreakLog(17);
  return {
    mbtiScores,
    xp: 1860,
    level: 4,
    streakDays: computeStreak(streakLog),
    streakLog,
    habits: DEFAULT_HABITS,
    goals: DEFAULT_GOALS,
    settings: DEFAULT_SETTINGS,
    notifications: DEFAULT_NOTIFICATIONS,
    timelineHistory: [
      { date: "May 2024", type: "INFP", label: "Mediator" },
      { date: "Nov 2024", type: "INTJ", label: "Architect" },
      { date: "May 2025", type: "INTJ", label: "Architect" },
    ],
  };
}

function loadState(): AppState {
  if (typeof window === "undefined") {
    return buildFreshState();
  }

  const raw = localStorage.getItem("personaai_state");
  if (!raw) {
    const mbtiRaw = localStorage.getItem("mbti_result");
    const mbtiScores = mbtiRaw ? JSON.parse(mbtiRaw) : null;
    return buildFreshState(mbtiScores);
  }

  try {
    const stored = JSON.parse(raw) as AppState;
    // Re-compute streak from log on every load so it's always accurate
    return { ...stored, streakDays: computeStreak(stored.streakLog ?? []) };
  } catch {
    return buildFreshState();
  }
}

function saveState(state: AppState) {
  if (typeof window === "undefined") return;
  localStorage.setItem("personaai_state", JSON.stringify(state));
  // Keep backward compat
  if (state.mbtiScores) {
    localStorage.setItem("mbti_result", JSON.stringify(state.mbtiScores));
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const patch = useCallback((partial: Partial<AppState>) => {
    setState((s) => ({ ...s, ...partial }));
  }, []);

  const setMBTIScores = useCallback((scores: MBTIScores) => {
    const profile = getMBTIProfile(scores.mbti);
    setState((s) => {
      const newHistory = [...s.timelineHistory];
      const today = new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" });
      const last = newHistory[newHistory.length - 1];
      if (!last || last.type !== scores.mbti) {
        newHistory.push({ date: today, type: scores.mbti, label: profile.label });
      } else {
        newHistory[newHistory.length - 1] = { ...last, date: today };
      }
      const newState = { ...s, mbtiScores: scores, timelineHistory: newHistory };
      saveState(newState);
      return newState;
    });
    localStorage.setItem("mbti_result", JSON.stringify(scores));
  }, []);

  const addXP = useCallback((amount: number) => {
    setState((s) => {
      const newXP = s.xp + amount;
      return { ...s, xp: newXP, level: xpToLevel(newXP) };
    });
  }, []);

  const logToday = useCallback(() => {
    const today = new Date().toISOString().split("T")[0];
    setState((s) => {
      if (s.streakLog.includes(today)) return s;
      const newLog = [...s.streakLog, today];
      // Always recompute from the actual log — no hardcoded Math.max
      const streak = computeStreak(newLog);
      return { ...s, streakLog: newLog, streakDays: streak };
    });
    addXP(50);
  }, [addXP]);

  const addHabit = useCallback((h: Omit<Habit, "id" | "doneThisWeek">) => {
    const newHabit: Habit = {
      ...h,
      id: `h_${Date.now()}`,
      doneThisWeek: new Array(7).fill(false),
    };
    setState((s) => ({ ...s, habits: [...s.habits, newHabit] }));
  }, []);

  const removeHabit = useCallback((id: string) => {
    setState((s) => ({ ...s, habits: s.habits.filter((h) => h.id !== id) }));
  }, []);

  const toggleHabitDay = useCallback((id: string, dayIndex: number) => {
    setState((s) => ({
      ...s,
      habits: s.habits.map((h) => {
        if (h.id !== id) return h;
        const next = [...h.doneThisWeek];
        next[dayIndex] = !next[dayIndex];
        return { ...h, doneThisWeek: next };
      }),
    }));
    addXP(20);
  }, [addXP]);

  const updateGoal = useCallback((id: string, progress: number) => {
    setState((s) => ({
      ...s,
      goals: s.goals.map((g) => (g.id === id ? { ...g, progress } : g)),
    }));
  }, []);

  const addGoal = useCallback((title: string) => {
    setState((s) => ({
      ...s,
      goals: [...s.goals, { id: `g_${Date.now()}`, title, progress: 0 }],
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  }, []);

  const markAllRead = useCallback(() => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const clearTestResult = useCallback(() => {
    setState((s) => ({ ...s, mbtiScores: null }));
    localStorage.removeItem("mbti_result");
  }, []);

  return (
    <StoreContext.Provider
      value={{
        ...state,
        setMBTIScores,
        addXP,
        logToday,
        addHabit,
        removeHabit,
        toggleHabitDay,
        updateGoal,
        addGoal,
        updateSettings,
        markNotificationRead,
        markAllRead,
        clearTestResult,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

// Derived helpers
export function useCurrentMBTI() {
  const { mbtiScores } = useStore();
  return mbtiScores;
}
