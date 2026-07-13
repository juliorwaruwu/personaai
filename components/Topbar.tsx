"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Bell, Search, Settings, LogOut, User, X, CheckCheck } from "lucide-react";
import { useStore } from "@/lib/store";
import { getMBTIProfile } from "@/lib/mbti-engine";

export default function Topbar({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  const { mbtiScores, settings, notifications, markNotificationRead, markAllRead } = useStore();
  const profile = mbtiScores ? getMBTIProfile(mbtiScores.mbti) : null;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const notifRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) setAvatarOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const notifTypeIcon: Record<string, string> = {
    result: "🎉",
    streak: "🔥",
    community: "💬",
    coach: "🤖",
  };

  const displayName = settings.name || "You";
  const displayMBTI = mbtiScores?.mbti ?? "—";
  const displayLabel = profile?.label ?? "Take the test";
  const initial = displayName.charAt(0).toUpperCase();

  const pages = [
    "Dashboard", "MBTI Test", "Career", "Relationship",
    "Growth", "Community", "AI Coach", "Timeline", "Content & Fun",
    "Settings", "Admin", "Personality Report",
  ];
  const filtered = searchQuery
    ? pages.filter((p) => p.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <header className="flex items-center justify-between gap-4 px-5 md:px-8 py-4 border-b border-border bg-bg/80 backdrop-blur sticky top-0 z-20">
      <div className="pl-10 md:pl-0">
        <h1 className="font-display font-bold text-lg md:text-xl leading-tight">{title}</h1>
        {subtitle && <p className="text-sm text-text-muted mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Search */}
        <div className="relative hidden sm:block">
          <button
            onClick={() => { setSearchOpen((o) => !o); setSearchQuery(""); }}
            className="w-9 h-9 rounded-full flex items-center justify-center text-text-muted hover:text-text hover:bg-surface transition-colors"
            aria-label="Search"
          >
            <Search size={17} />
          </button>
          {searchOpen && (
            <div className="absolute right-0 top-11 w-64 rounded-xl border border-border shadow-2xl overflow-hidden z-50" style={{ background: "var(--surface)" }}>
              <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border">
                <Search size={14} className="text-text-muted" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pages..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-text-faint"
                />
              </div>
              {filtered.length > 0 && (
                <div className="py-1 max-h-48 overflow-y-auto">
                  {filtered.map((p) => (
                    <Link
                      key={p}
                      href={`/${p.toLowerCase().replace(/ & /g, "-").replace(/ /g, "").replace("mbtitemp", "test").replace("personalityreport", "personality")}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
                    >
                      {p}
                    </Link>
                  ))}
                </div>
              )}
              {searchQuery && filtered.length === 0 && (
                <div className="px-4 py-3 text-sm text-text-faint">No results for "{searchQuery}"</div>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen((o) => !o); setAvatarOpen(false); }}
            className="relative w-9 h-9 rounded-full flex items-center justify-center text-text-muted hover:text-text hover:bg-surface transition-colors"
            aria-label="Notifications"
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full flex items-center justify-center text-[8px] text-white font-bold"
                style={{ background: "var(--brand-pink)" }} />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-11 w-80 rounded-xl border border-border shadow-2xl z-50 overflow-hidden" style={{ background: "var(--surface)" }}>
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="text-sm font-semibold">Notifications</div>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-[11px] text-text-muted hover:text-text flex items-center gap-1">
                      <CheckCheck size={12} /> Mark all read
                    </button>
                  )}
                  <button onClick={() => setNotifOpen(false)}><X size={15} className="text-text-muted" /></button>
                </div>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-border">
                {notifications.length === 0 && (
                  <div className="px-4 py-6 text-sm text-text-faint text-center">No notifications</div>
                )}
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`w-full text-left px-4 py-3 hover:bg-surface-2 transition-colors ${!n.read ? "bg-surface-2/50" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-base mt-0.5">{notifTypeIcon[n.type]}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium flex items-center gap-2">
                          {n.title}
                          {!n.read && <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--brand-pink)" }} />}
                        </div>
                        <div className="text-xs text-text-muted mt-0.5 leading-relaxed">{n.body}</div>
                        <div className="text-[10px] text-text-faint mt-1">{n.time}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Avatar / Profile dropdown */}
        <div className="relative pl-2 border-l border-border" ref={avatarRef}>
          <button
            onClick={() => { setAvatarOpen((o) => !o); setNotifOpen(false); }}
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0"
              style={{ background: "var(--brand-gradient)" }}
            >
              {initial}
            </div>
            <div className="hidden sm:block leading-tight text-left">
              <div className="text-sm font-medium">{displayName}</div>
              <div className="text-[11px] text-text-muted">
                {displayMBTI} · {displayLabel}
              </div>
            </div>
          </button>

          {avatarOpen && (
            <div className="absolute right-0 top-11 w-52 rounded-xl border border-border shadow-2xl z-50 overflow-hidden py-1" style={{ background: "var(--surface)" }}>
              <div className="px-4 py-3 border-b border-border">
                <div className="text-sm font-semibold">{displayName}</div>
                <div className="text-xs text-text-muted">{displayMBTI} — {displayLabel}</div>
              </div>
              <Link href="/personality" onClick={() => setAvatarOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-text-muted hover:text-text hover:bg-surface-2 transition-colors">
                <User size={15} /> Personality Report
              </Link>
              <Link href="/settings" onClick={() => setAvatarOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-text-muted hover:text-text hover:bg-surface-2 transition-colors">
                <Settings size={15} /> Settings
              </Link>
              <div className="border-t border-border mt-1 pt-1">
                <button
                  onClick={() => { setAvatarOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-text-muted hover:text-text hover:bg-surface-2 transition-colors"
                >
                  <LogOut size={15} /> Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
