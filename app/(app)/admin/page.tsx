"use client";

import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { Download, RefreshCw } from "lucide-react";
import Topbar from "@/components/Topbar";
import { StatCard } from "@/components/ui";
import { adminStats, mbtiDistribution, topCountries } from "@/lib/mock-data";

const tabs = ["Overview", "Users", "Analytics", "Settings"] as const;
type Tab = (typeof tabs)[number];

const activeCommunities = [
  { name: "INTJ Community", members: 1245, growth: "+8.2%" },
  { name: "INFJ Community", members: 980, growth: "+12.1%" },
  { name: "ENFP Community", members: 874, growth: "+15.4%" },
  { name: "INTP Community", members: 721, growth: "+6.8%" },
  { name: "ENTJ Community", members: 654, growth: "+9.3%" },
];

const recentActivity = [
  { user: "Alex Chen", action: "Completed MBTI Test", type: "INTJ", time: "2m ago" },
  { user: "Sam Rivera", action: "Joined INFP Community", type: "INFP", time: "5m ago" },
  { user: "Jordan Park", action: "Achieved Level 15", type: "ENFP", time: "12m ago" },
  { user: "Maya Torres", action: "Completed 30-day Streak", type: "ENTP", time: "18m ago" },
  { user: "Kai Yamamoto", action: "Published Community Post", type: "ISTJ", time: "24m ago" },
];

const weeklyTests = [
  { day: "Mon", count: 142 },
  { day: "Tue", count: 189 },
  { day: "Wed", count: 234 },
  { day: "Thu", count: 178 },
  { day: "Fri", count: 256 },
  { day: "Sat", count: 312 },
  { day: "Sun", count: 198 },
];

function AnimatedStat({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const steps = 40;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVal(Math.round((target * i) / steps));
      if (i >= steps) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [target]);
  return <span>{prefix}{val.toLocaleString()}{suffix}</span>;
}

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [refreshed, setRefreshed] = useState(false);

  function handleRefresh() {
    setRefreshed(true);
    setTimeout(() => setRefreshed(false), 1500);
  }

  function handleExport() {
    const rows = [
      ["Metric", "Value", "Change"],
      ...adminStats.map((s) => [s.label, s.value, s.delta]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "personaai_stats.csv";
    a.click();
  }

  return (
    <>
      <Topbar title="Admin Dashboard" subtitle="Platform-wide analytics and management" />

      <div className="p-5 md:p-8 space-y-5">
        {/* Tab bar */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5 border-b border-border">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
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
          <div className="flex gap-2">
            <button
              onClick={handleRefresh}
              className={`btn-secondary text-xs px-3 py-1.5 flex items-center gap-1.5 ${refreshed ? "opacity-60" : ""}`}
            >
              <RefreshCw size={12} className={refreshed ? "animate-spin" : ""} />
              {refreshed ? "Refreshed" : "Refresh"}
            </button>
            <button
              onClick={handleExport}
              className="btn-secondary text-xs px-3 py-1.5 flex items-center gap-1.5"
            >
              <Download size={12} /> Export CSV
            </button>
          </div>
        </div>

        {/* ── Overview ── */}
        {tab === "Overview" && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {adminStats.map((s) => (
                <StatCard key={s.label} label={s.label} value={s.value} delta={s.delta} />
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-5">
              <div className="card p-6">
                <div className="font-display font-semibold mb-4">MBTI Distribution</div>
                <div className="flex items-center gap-6">
                  <div className="w-36 h-36 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={mbtiDistribution} dataKey="value" nameKey="name" innerRadius={38} outerRadius={60} strokeWidth={0}>
                          {mbtiDistribution.map((d) => (
                            <Cell key={d.name} fill={d.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-1 space-y-2">
                    {mbtiDistribution.map((d) => (
                      <div key={d.name} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                          <span className="text-text-muted">{d.name}</span>
                        </div>
                        <span className="font-medium">{d.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="font-display font-semibold mb-4">Top Countries</div>
                <div className="space-y-3">
                  {topCountries.map((c) => (
                    <div key={c.name}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="text-text-muted">{c.name}</span>
                        <span className="font-medium">{c.pct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "var(--surface-2)" }}>
                        <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: "var(--brand-gradient)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Weekly tests chart */}
            <div className="card p-6">
              <div className="font-display font-semibold mb-4">Tests This Week</div>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyTests} barSize={28}>
                    <XAxis dataKey="day" tick={{ fill: "var(--text-faint)", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                      cursor={{ fill: "var(--surface-2)" }}
                    />
                    <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {/* ── Users ── */}
        {tab === "Users" && (
          <div className="space-y-5">
            <div className="card p-6">
              <div className="font-display font-semibold mb-4">Most Active Communities</div>
              <div className="divide-y divide-border">
                {activeCommunities.map((c) => (
                  <div key={c.name} className="flex items-center justify-between py-3">
                    <div>
                      <div className="text-sm font-medium">{c.name}</div>
                      <div className="text-xs text-text-muted">{c.members.toLocaleString()} members</div>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: "var(--success)" }}>{c.growth}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <div className="font-display font-semibold mb-4">Recent Activity</div>
              <div className="space-y-3">
                {recentActivity.map((a, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{ background: "var(--brand-gradient)" }}
                    >
                      {a.user.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium">{a.user} <span className="text-text-muted font-normal">· {a.type}</span></div>
                      <div className="text-xs text-text-muted">{a.action}</div>
                    </div>
                    <span className="text-[11px] text-text-faint shrink-0">{a.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Analytics ── */}
        {tab === "Analytics" && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Avg. Session", value: "12m 34s", delta: "+4.2%" },
                { label: "Test Completion", value: "78%", delta: "+2.1%" },
                { label: "7-Day Retention", value: "61%", delta: "+5.8%" },
                { label: "NPS Score", value: "72", delta: "+8" },
              ].map((s) => (
                <StatCard key={s.label} label={s.label} value={s.value} delta={s.delta} />
              ))}
            </div>

            <div className="card p-6">
              <div className="font-display font-semibold mb-2">Platform Health</div>
              <p className="text-sm text-text-muted mb-5">Key metrics are trending positively across all core growth indicators.</p>
              {[
                { label: "User Growth", value: 84 },
                { label: "Engagement Rate", value: 71 },
                { label: "Content Quality", value: 92 },
                { label: "Community Activity", value: 67 },
              ].map((m) => (
                <div key={m.label} className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-text-muted">{m.label}</span>
                    <span className="font-semibold">{m.value}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "var(--surface-2)" }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${m.value}%`, background: "var(--brand-gradient)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Settings ── */}
        {tab === "Settings" && (
          <div className="card p-6 max-w-lg space-y-4">
            <div className="font-display font-semibold">Platform Settings</div>
            {[
              { label: "Maintenance Mode", desc: "Take the platform offline for updates" },
              { label: "New User Registration", desc: "Allow new users to create accounts" },
              { label: "Community Posts", desc: "Allow users to publish community posts" },
              { label: "Test Available", desc: "Allow users to take the MBTI test" },
            ].map((s, i) => {
              const [on, setOn] = useState(i !== 0);
              return (
                <div key={s.label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <div className="text-sm font-medium">{s.label}</div>
                    <div className="text-xs text-text-muted mt-0.5">{s.desc}</div>
                  </div>
                  <button
                    onClick={() => setOn(!on)}
                    className="relative w-11 h-6 rounded-full transition-colors shrink-0"
                    style={{ background: on ? "var(--brand-gradient)" : "var(--surface-2)", border: "1px solid var(--border-strong)" }}
                    role="switch"
                    aria-checked={on}
                  >
                    <span
                      className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
                      style={{ left: on ? "calc(100% - 1.4rem)" : "0.1rem" }}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
