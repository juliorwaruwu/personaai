"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Briefcase,
  Heart,
  TrendingUp,
  Users,
  Sparkles,
  Clock,
  MessageCircle,
  Settings,
  ShieldCheck,
  X,
  Menu,
  Brain,
} from "lucide-react";
import Logo from "./Logo";
import { useStore } from "@/lib/store";
import { getMBTIProfile } from "@/lib/mbti-engine";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/test", label: "MBTI Test", icon: ClipboardList },
  { href: "/career", label: "Career", icon: Briefcase },
  { href: "/compatibility", label: "Relationship", icon: Heart },
  { href: "/growth", label: "Growth", icon: TrendingUp },
  { href: "/community", label: "Community", icon: Users },
  { href: "/coach", label: "AI Coach", icon: MessageCircle },
  { href: "/timeline", label: "Timeline", icon: Clock },
  { href: "/content", label: "Content & Fun", icon: Sparkles },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { mbtiScores, settings, xp, level } = useStore();
  const profile = mbtiScores ? getMBTIProfile(mbtiScores.mbti) : null;

  // Close on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const NavContent = () => (
    <div className="flex flex-col h-full py-5 px-3">
      <div className="px-2 mb-6 flex items-center justify-between">
        <Link href="/" onClick={() => setMobileOpen(false)}>
          <Logo size="sm" />
        </Link>
        <button
          className="md:hidden text-text-muted hover:text-text"
          onClick={() => setMobileOpen(false)}
        >
          <X size={18} />
        </button>
      </div>

      {/* User mini profile */}
      {mbtiScores && profile && (
        <div className="mx-2 mb-4 p-3 rounded-xl border border-border" style={{ background: "var(--surface-2)" }}>
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm text-white shrink-0"
              style={{ background: "var(--brand-gradient)" }}
            >
              {mbtiScores.mbti}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold truncate">{settings.name}</div>
              <div className="text-[10px] text-text-muted">{profile.label} · Lv.{level}</div>
            </div>
          </div>
          <div className="mt-2.5">
            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "var(--surface)" }}>
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(100, Math.round((xp % 1000) / 10))}%`,
                  background: "var(--brand-gradient)",
                }}
              />
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 flex flex-col gap-0.5 overflow-y-auto">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (pathname?.startsWith(href + "/") && href !== "/dashboard");
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all relative ${
                active
                  ? "bg-surface-2 text-text font-medium"
                  : "text-text-muted hover:text-text hover:bg-surface"
              }`}
            >
              {active && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                  style={{ background: "var(--brand-purple)" }}
                />
              )}
              <Icon
                size={17}
                strokeWidth={2}
                style={active ? { color: "var(--brand-purple)" } : undefined}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-0.5 pt-3 mt-3 border-t border-border">
        <Link
          href="/admin"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
            pathname?.startsWith("/admin")
              ? "bg-surface-2 text-text font-medium"
              : "text-text-muted hover:text-text hover:bg-surface"
          }`}
        >
          <ShieldCheck size={17} strokeWidth={2} />
          Admin
        </Link>
        <Link
          href="/settings"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
            pathname?.startsWith("/settings")
              ? "bg-surface-2 text-text font-medium"
              : "text-text-muted hover:text-text hover:bg-surface"
          }`}
        >
          <Settings size={17} strokeWidth={2} />
          Settings
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-30 w-9 h-9 rounded-lg flex items-center justify-center text-text-muted hover:text-text hover:bg-surface transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`md:hidden fixed left-0 top-0 bottom-0 w-[260px] z-50 bg-bg-elevated border-r border-border transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <NavContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-[220px] shrink-0 flex-col border-r border-border bg-bg-elevated h-screen sticky top-0">
        <NavContent />
      </aside>
    </>
  );
}
