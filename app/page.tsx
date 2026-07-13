"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Brain, Check, Star, Zap, Users, TrendingUp, Heart, Shield } from "lucide-react";
import Logo from "@/components/Logo";
import { landingStats, featureCategories } from "@/lib/mock-data";

const MBTI_TYPES = ["INTJ","INFJ","ENTP","ENFP","ISTJ","ESFP","ENTJ","INFP","ISTP","ENFJ","INTP","ESTP","ISFJ","ESFP","ESTJ","ISFP"];

const TESTIMONIALS = [
  { name: "Alex C.", type: "INTJ", text: "The career matching is incredibly accurate — it even knew I'd hate open-plan offices.", stars: 5 },
  { name: "Sam R.", type: "INFP", text: "The AI coach actually understands how I think. It's like talking to someone who finally gets me.", stars: 5 },
  { name: "Jordan P.", type: "ENFP", text: "I took it with my partner and the compatibility breakdown was spot on. 10/10.", stars: 5 },
];

const HOW_STEPS = [
  { icon: Brain, title: "Take the Test", desc: "40 carefully crafted questions that map your cognitive patterns across all four MBTI dimensions.", color: "var(--cat-self)" },
  { icon: Zap, title: "Get Your AI Report", desc: "Instantly receive a deep-dive personality analysis with Big Five traits, EQ scores, and career matches.", color: "var(--brand-purple)" },
  { icon: TrendingUp, title: "Grow Continuously", desc: "Use your Coach, track habits, build streaks, and watch your personality evolve over time.", color: "var(--cat-growth)" },
];

export default function LandingPage() {
  const [typeIdx, setTypeIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const interval = setInterval(() => {
      setTypeIdx((i) => (i + 1) % MBTI_TYPES.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
      {/* ─── Navbar ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-20 backdrop-blur border-b border-border" style={{ background: "color-mix(in srgb, var(--bg) 80%, transparent)" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <Logo size="sm" />
          <nav className="hidden md:flex items-center gap-8 text-sm text-text-muted">
            <a href="#features" className="hover:text-text transition-colors">Features</a>
            <a href="#how" className="hover:text-text transition-colors">How It Works</a>
            <a href="#reviews" className="hover:text-text transition-colors">Reviews</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn-secondary text-sm px-4 py-2 hidden sm:block">Dashboard</Link>
            <Link href="/test" className="btn-primary text-sm px-4 py-2">Take Free Test</Link>
          </div>
        </div>
      </header>

      {/* ─── Hero ───────────────────────────────────────────────────── */}
      <section id="home" className="relative overflow-hidden">
        {/* Background glow blobs */}
        <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20 pointer-events-none" style={{ background: "var(--brand-purple)" }} />
        <div className="absolute top-32 right-1/4 w-72 h-72 rounded-full blur-[100px] opacity-15 pointer-events-none" style={{ background: "var(--brand-pink)" }} />

        <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center relative">
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-6"
              style={{ borderColor: "color-mix(in srgb, var(--brand-purple) 40%, transparent)", color: "var(--brand-purple)", background: "color-mix(in srgb, var(--brand-purple) 10%, transparent)" }}>
              <Brain size={12} />
              AI-Powered Personality Analysis · Free
            </div>

            {/* Headline */}
            <h1 className="font-display font-extrabold text-4xl md:text-6xl leading-[1.05] tracking-tight mb-5">
              Know Yourself<br />
              <span className="text-gradient">Deeply</span> — with AI
            </h1>

            <p className="text-text-muted text-lg mb-8 max-w-md leading-relaxed">
              Discover your MBTI type, career path, relationship compatibility, and growth roadmap — all personalized by AI to <em>you</em>.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-12">
              <Link href="/test" className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-base">
                Take Free Test <ArrowRight size={17} />
              </Link>
              <Link href="/dashboard" className="btn-secondary px-7 py-3.5 text-base">
                View Dashboard
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-4 text-xs text-text-faint">
              {["40-question test", "Instant results", "No sign-up needed", "100% free"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <Check size={12} style={{ color: "var(--success)" }} /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div
            className="relative flex items-center justify-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s",
            }}
          >
            <div className="absolute w-80 h-80 rounded-full blur-3xl opacity-25 pointer-events-none" style={{ background: "var(--brand-gradient)" }} />
            <div className="relative card p-8 text-center min-w-[260px]" style={{ border: "1px solid color-mix(in srgb, var(--brand-purple) 30%, var(--border))" }}>
              <div className="text-xs text-text-muted mb-4 font-medium">You might be…</div>
              <div
                key={typeIdx}
                className="font-display font-extrabold text-gradient mb-2"
                style={{ fontSize: "3.5rem", lineHeight: 1, transition: "opacity 0.3s" }}
              >
                {MBTI_TYPES[typeIdx]}
              </div>
              <div className="text-sm text-text-muted mb-6">One of 16 unique personality types</div>
              <Link href="/test" className="btn-primary text-sm px-5 py-2 w-full block">Discover yours →</Link>

              {/* Stats mini-row */}
              <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-border">
                {landingStats.slice(0, 3).map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-display font-bold text-base text-gradient">{s.value}</div>
                    <div className="text-[10px] text-text-faint mt-0.5 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How It Works ───────────────────────────────────────────── */}
      <section id="how" className="max-w-5xl mx-auto px-5 md:px-8 py-16 md:py-20 w-full">
        <div className="text-center mb-12">
          <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--brand-purple)" }}>HOW IT WORKS</div>
          <h2 className="font-display font-bold text-2xl md:text-4xl">Three steps to know yourself</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {HOW_STEPS.map((step, i) => (
            <div key={step.title} className="card p-6 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-5xl font-display font-black text-text-faint opacity-[0.07]">{i + 1}</div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `color-mix(in srgb, ${step.color} 18%, transparent)` }}>
                <step.icon size={20} style={{ color: step.color }} />
              </div>
              <div className="font-display font-bold mb-2">{step.title}</div>
              <p className="text-sm text-text-muted leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Features ───────────────────────────────────────────────── */}
      <section id="features" className="max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-16 w-full">
        <div className="text-center mb-12">
          <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--brand-pink)" }}>FEATURES</div>
          <h2 className="font-display font-bold text-2xl md:text-4xl">One platform, six ways to grow</h2>
          <p className="text-text-muted mt-3 max-w-lg mx-auto">
            From self discovery to career, relationships, growth, community and content — everything connects to your personality profile.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featureCategories.map((cat) => (
            <div key={cat.key} className="card card-hover p-5">
              <div className="text-[11px] font-bold tracking-wider uppercase mb-4 pb-3 border-b border-border" style={{ color: cat.color }}>
                {cat.title}
              </div>
              <ul className="space-y-2.5">
                {cat.items.slice(0, 5).map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-text-muted">
                    <Check size={13} style={{ color: cat.color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Testimonials ───────────────────────────────────────────── */}
      <section id="reviews" className="max-w-5xl mx-auto px-5 md:px-8 py-10 md:py-16 w-full">
        <div className="text-center mb-10">
          <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--cat-growth)" }}>REVIEWS</div>
          <h2 className="font-display font-bold text-2xl md:text-4xl">What people are saying</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card p-6">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} size={13} fill="var(--warning)" style={{ color: "var(--warning)" }} />
                ))}
              </div>
              <p className="text-sm text-text-muted leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ background: "var(--brand-gradient)" }}>
                  {t.name.charAt(0)}
                </div>
                <div className="text-xs">
                  <span className="font-medium">{t.name}</span>
                  <span className="text-text-faint ml-1">· {t.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA ────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-5 md:px-8 pb-24 w-full">
        <div className="card p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ background: "var(--brand-gradient)" }} />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4 relative"
            style={{ background: "color-mix(in srgb, var(--brand-purple) 15%, transparent)", color: "var(--brand-purple)" }}>
            <Zap size={11} /> 18,450+ people have discovered their type
          </div>
          <h3 className="font-display font-bold text-2xl md:text-4xl mb-4 relative">
            Ready to discover who you really are?
          </h3>
          <p className="text-text-muted mb-8 relative max-w-md mx-auto">
            Take the free 40-question MBTI test and get your full AI personality report in under 10 minutes.
          </p>
          <Link href="/test" className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-base relative">
            Take Free Test <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────────────────────── */}
      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <div className="flex gap-6 text-xs text-text-faint">
            <a href="#" className="hover:text-text-muted transition-colors">Privacy</a>
            <a href="#" className="hover:text-text-muted transition-colors">Terms</a>
            <a href="#" className="hover:text-text-muted transition-colors">Contact</a>
          </div>
          <p className="text-xs text-text-faint">© {new Date().getFullYear()} PersonaAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
