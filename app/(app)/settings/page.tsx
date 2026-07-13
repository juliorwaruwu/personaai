"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  User, Bell, Shield, Palette, ClipboardList,
  Check, Trash2, Save, ChevronRight,
} from "lucide-react";
import Topbar from "@/components/Topbar";
import { useStore } from "@/lib/store";
import { getMBTIProfile } from "@/lib/mbti-engine";

const tabs = ["Profile", "Notifications", "Privacy", "Appearance", "Test"] as const;
type Tab = (typeof tabs)[number];

const tabIcons = {
  Profile: User,
  Notifications: Bell,
  Privacy: Shield,
  Appearance: Palette,
  Test: ClipboardList,
};

const ACCENT_COLORS = [
  { key: "purple", label: "Purple", hex: "#8b5cf6" },
  { key: "pink", label: "Pink", hex: "#ec4899" },
  { key: "blue", label: "Blue", hex: "#3b82f6" },
  { key: "green", label: "Green", hex: "#14b88a" },
] as const;

export default function SettingsPage() {
  const router = useRouter();
  const { settings, mbtiScores, updateSettings, clearTestResult } = useStore();
  const profile = mbtiScores ? getMBTIProfile(mbtiScores.mbti) : null;
  const [tab, setTab] = useState<Tab>("Profile");
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState(settings.name);
  const [bio, setBio] = useState(settings.bio);

  function handleSaveProfile() {
    updateSettings({ name, bio });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <>
      <Topbar title="Settings" subtitle="Manage your account and preferences" />

      <div className="p-5 md:p-8 flex flex-col md:flex-row gap-6 max-w-4xl">
        {/* Tab sidebar */}
        <div className="md:w-52 shrink-0">
          <div className="card p-2 flex flex-row md:flex-col gap-1 overflow-x-auto">
            {tabs.map((t) => {
              const Icon = tabIcons[t];
              return (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap w-full text-left ${
                    tab === t
                      ? "bg-surface-2 text-text font-medium"
                      : "text-text-muted hover:text-text hover:bg-surface"
                  }`}
                >
                  <Icon size={15} style={tab === t ? { color: "var(--brand-purple)" } : undefined} />
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">

          {/* ── Profile ── */}
          {tab === "Profile" && (
            <div className="card p-6 space-y-5">
              <div className="font-display font-semibold text-lg">Profile</div>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-display font-bold text-white shrink-0"
                  style={{ background: "var(--brand-gradient)" }}
                >
                  {name.charAt(0).toUpperCase() || "U"}
                </div>
                <div>
                  <div className="text-sm font-medium">{name}</div>
                  {mbtiScores && profile && (
                    <div className="text-xs text-text-muted">{mbtiScores.mbti} — {profile.label}</div>
                  )}
                  <div className="text-xs text-text-faint mt-1">Avatar uses your initials</div>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted mb-2">Display Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-border-strong transition-colors"
                  placeholder="Your name"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-text-muted mb-2">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-border-strong transition-colors resize-none"
                  placeholder="Tell us a bit about yourself..."
                />
              </div>

              {/* MBTI display */}
              {mbtiScores && profile && (
                <div className="card p-4 flex items-center justify-between" style={{ background: "var(--surface-2)" }}>
                  <div>
                    <div className="text-xs text-text-muted mb-0.5">Your MBTI Type</div>
                    <div className="font-display font-bold">{mbtiScores.mbti} — {profile.label}</div>
                    <div className="text-xs text-text-muted mt-0.5 italic">"{profile.tagline}"</div>
                  </div>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0"
                    style={{ background: "var(--brand-gradient)" }}
                  >
                    {mbtiScores.mbti}
                  </div>
                </div>
              )}

              <button
                onClick={handleSaveProfile}
                className="btn-primary flex items-center gap-2 px-5 py-2.5 text-sm"
              >
                {saved ? <><Check size={15} /> Saved!</> : <><Save size={15} /> Save Changes</>}
              </button>
            </div>
          )}

          {/* ── Notifications ── */}
          {tab === "Notifications" && (
            <div className="card p-6 space-y-4">
              <div className="font-display font-semibold text-lg">Notifications</div>

              {[
                {
                  key: "notifications" as const,
                  label: "Push Notifications",
                  desc: "Get notified about test results, streaks, and community activity",
                },
                {
                  key: "emailUpdates" as const,
                  label: "Email Updates",
                  desc: "Receive weekly personality insights and tips via email",
                },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <div className="text-sm font-medium">{label}</div>
                    <div className="text-xs text-text-muted mt-0.5">{desc}</div>
                  </div>
                  <button
                    onClick={() => updateSettings({ [key]: !settings[key] })}
                    className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${settings[key] ? "" : ""}`}
                    style={{ background: settings[key] ? "var(--brand-gradient)" : "var(--surface-2)", border: "1px solid var(--border-strong)" }}
                    aria-checked={settings[key]}
                    role="switch"
                  >
                    <span
                      className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
                      style={{ left: settings[key] ? "calc(100% - 1.4rem)" : "0.1rem" }}
                    />
                  </button>
                </div>
              ))}

              <div className="pt-2">
                <div className="text-xs text-text-faint">
                  Notification preferences are stored locally on this device.
                </div>
              </div>
            </div>
          )}

          {/* ── Privacy ── */}
          {tab === "Privacy" && (
            <div className="card p-6 space-y-4">
              <div className="font-display font-semibold text-lg">Privacy</div>

              {[
                {
                  key: "publicProfile" as const,
                  label: "Public Profile",
                  desc: "Allow others to see your MBTI type and personality summary",
                },
                {
                  key: "shareData" as const,
                  label: "Share Analytics Data",
                  desc: "Help improve PersonaAI by sharing anonymized usage data",
                },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <div className="text-sm font-medium">{label}</div>
                    <div className="text-xs text-text-muted mt-0.5">{desc}</div>
                  </div>
                  <button
                    onClick={() => updateSettings({ [key]: !settings[key] })}
                    className="relative w-11 h-6 rounded-full transition-colors shrink-0"
                    style={{ background: settings[key] ? "var(--brand-gradient)" : "var(--surface-2)", border: "1px solid var(--border-strong)" }}
                    role="switch"
                    aria-checked={settings[key]}
                  >
                    <span
                      className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
                      style={{ left: settings[key] ? "calc(100% - 1.4rem)" : "0.1rem" }}
                    />
                  </button>
                </div>
              ))}

              <div className="pt-2 space-y-3">
                <button className="btn-secondary w-full text-sm flex items-center justify-between px-4 py-3">
                  <span>Download My Data</span>
                  <ChevronRight size={15} />
                </button>
                <button
                  onClick={() => {
                    if (confirm("This will delete all your data. Are you sure?")) {
                      localStorage.clear();
                      window.location.reload();
                    }
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-colors text-red-400 border-red-900/40 hover:bg-red-950/20"
                >
                  <span>Delete All Data</span>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          )}

          {/* ── Appearance ── */}
          {tab === "Appearance" && (
            <div className="card p-6 space-y-5">
              <div className="font-display font-semibold text-lg">Appearance</div>

              <div>
                <div className="text-sm font-medium mb-3">Accent Color</div>
                <div className="flex items-center gap-3 flex-wrap">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.key}
                      onClick={() => updateSettings({ accentColor: c.key })}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <div
                        className="w-10 h-10 rounded-xl transition-all"
                        style={{
                          background: c.hex,
                          outline: settings.accentColor === c.key ? `2px solid ${c.hex}` : "2px solid transparent",
                          outlineOffset: 2,
                        }}
                      />
                      <span className="text-[11px] text-text-muted">{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between py-3 border-t border-border">
                <div>
                  <div className="text-sm font-medium">Reduce Motion</div>
                  <div className="text-xs text-text-muted mt-0.5">Disable animations across the app</div>
                </div>
                <button
                  onClick={() => updateSettings({ reducedMotion: !settings.reducedMotion })}
                  className="relative w-11 h-6 rounded-full transition-colors shrink-0"
                  style={{ background: settings.reducedMotion ? "var(--brand-gradient)" : "var(--surface-2)", border: "1px solid var(--border-strong)" }}
                  role="switch"
                  aria-checked={settings.reducedMotion}
                >
                  <span
                    className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
                    style={{ left: settings.reducedMotion ? "calc(100% - 1.4rem)" : "0.1rem" }}
                  />
                </button>
              </div>

              <div className="text-xs text-text-faint pt-1">
                Dark mode is always on — it's the only way.
              </div>
            </div>
          )}

          {/* ── Test ── */}
          {tab === "Test" && (
            <div className="card p-6 space-y-5">
              <div className="font-display font-semibold text-lg">MBTI Test</div>

              {mbtiScores && (
                <div className="card p-4 flex items-center gap-3" style={{ background: "var(--surface-2)" }}>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0"
                    style={{ background: "var(--brand-gradient)" }}
                  >
                    {mbtiScores.mbti}
                  </div>
                  <div>
                    <div className="text-sm font-medium">Current Result: {mbtiScores.mbti}</div>
                    <div className="text-xs text-text-muted">{profile?.label}</div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <button
                  onClick={() => router.push("/test")}
                  className="btn-primary w-full text-sm flex items-center justify-center gap-2 py-3"
                >
                  <ClipboardList size={16} />
                  {mbtiScores ? "Re-take Test" : "Take MBTI Test"}
                </button>
                {mbtiScores && (
                  <button
                    onClick={() => {
                      if (confirm("This will clear your current MBTI result. Continue?")) {
                        clearTestResult();
                      }
                    }}
                    className="btn-secondary w-full text-sm flex items-center justify-center gap-2 py-3"
                  >
                    <Trash2 size={15} /> Clear Test Result
                  </button>
                )}
              </div>

              <div className="text-xs text-text-muted leading-relaxed">
                Re-taking the test will update your personality profile, timeline, and all personalized recommendations across the app.
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
