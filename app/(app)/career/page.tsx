"use client";

import { useState } from "react";
import { Code2, LineChart, Cpu, LayoutGrid, ShieldCheck, ChevronDown, ChevronUp, MapPin, DollarSign, TrendingUp, Star } from "lucide-react";
import Topbar from "@/components/Topbar";
import { ProgressBar } from "@/components/ui";
import { useStore } from "@/lib/store";
import { getMBTIProfile } from "@/lib/mbti-engine";

const ICONS: Record<string, typeof Code2> = {
  code: Code2, chart: LineChart, cpu: Cpu, layout: LayoutGrid, shield: ShieldCheck,
};

const CAREER_DETAILS: Record<string, {
  description: string;
  salary: string;
  growth: string;
  skills: string[];
  outlook: "excellent" | "good" | "fair";
}> = {
  "Software Engineer": {
    description: "Design, build, and maintain software systems. One of the most in-demand roles globally, ideal for analytical, problem-solving personalities.",
    salary: "$95,000 – $185,000/yr",
    growth: "+25% next 10 years",
    skills: ["Python / JavaScript", "System Design", "Algorithms", "APIs", "Git"],
    outlook: "excellent",
  },
  "Data Scientist": {
    description: "Extract insights from complex datasets to drive business decisions. Combines statistics, machine learning, and domain knowledge.",
    salary: "$90,000 – $165,000/yr",
    growth: "+36% next 10 years",
    skills: ["Python / R", "Machine Learning", "SQL", "Data Visualization", "Statistics"],
    outlook: "excellent",
  },
  "AI Engineer": {
    description: "Build and deploy AI and ML systems at scale. One of the fastest-growing fields requiring both engineering depth and mathematical intuition.",
    salary: "$130,000 – $230,000/yr",
    growth: "+40% next 10 years",
    skills: ["Deep Learning", "LLMs", "MLOps", "Python", "Cloud (AWS/GCP)"],
    outlook: "excellent",
  },
  "Product Manager": {
    description: "Define product vision, set priorities, and coordinate between engineering, design, and business. Requires systems thinking and strong communication.",
    salary: "$110,000 – $180,000/yr",
    growth: "+10% next 10 years",
    skills: ["Roadmapping", "User Research", "Analytics", "Stakeholder Mgmt", "Agile"],
    outlook: "good",
  },
  "Cyber Security Analyst": {
    description: "Protect systems and networks from threats. A growing field as digital infrastructure expands globally.",
    salary: "$85,000 – $155,000/yr",
    growth: "+35% next 10 years",
    skills: ["Network Security", "Penetration Testing", "SIEM", "Risk Assessment", "Python"],
    outlook: "excellent",
  },
  "Research Scientist": {
    description: "Conduct fundamental and applied research to advance knowledge in a field. Ideal for deep thinkers who value intellectual depth over breadth.",
    salary: "$85,000 – $160,000/yr",
    growth: "+8% next 10 years",
    skills: ["Research Design", "Academic Writing", "Data Analysis", "Domain Expertise", "Publication"],
    outlook: "good",
  },
  "CEO / Executive": {
    description: "Lead an organization at the highest level — defining strategy, culture, and long-term direction.",
    salary: "$150,000 – $500,000+/yr",
    growth: "Varies by industry",
    skills: ["Strategic Planning", "Leadership", "Finance", "Communication", "Decision Making"],
    outlook: "good",
  },
  "Entrepreneur": {
    description: "Start and grow your own venture. High risk, high reward. Requires resilience, creativity, and business acumen.",
    salary: "$0 – Unlimited",
    growth: "Self-determined",
    skills: ["Business Model Design", "Sales", "Team Building", "Product Development", "Resilience"],
    outlook: "excellent",
  },
  "Counselor / Therapist": {
    description: "Help individuals navigate mental health challenges, personal growth, and life transitions.",
    salary: "$55,000 – $100,000/yr",
    growth: "+22% next 10 years",
    skills: ["Active Listening", "CBT / DBT", "Empathy", "Clinical Assessment", "Ethics"],
    outlook: "excellent",
  },
  "Writer / Author": {
    description: "Create written content — fiction, non-fiction, journalism, or technical writing. Deeply personal and creatively fulfilling.",
    salary: "$40,000 – $120,000+/yr",
    growth: "Varies widely",
    skills: ["Storytelling", "Research", "Editing", "Publishing", "SEO / Content Strategy"],
    outlook: "fair",
  },
};

const FILTERS = ["All", "Tech", "Creative", "Business", "Science", "People"] as const;
type Filter = (typeof FILTERS)[number];

const CATEGORY_MAP: Record<string, Filter> = {
  "Software Engineer": "Tech",
  "Data Scientist": "Tech",
  "AI Engineer": "Tech",
  "Cyber Security Analyst": "Tech",
  "Software Architect": "Tech",
  "Product Manager": "Business",
  "CEO / Executive": "Business",
  "Entrepreneur": "Business",
  "Management Consultant": "Business",
  "Lawyer": "Business",
  "Investment Banker": "Business",
  "Research Scientist": "Science",
  "Mathematician": "Science",
  "Philosopher / Ethicist": "Science",
  "Counselor / Therapist": "People",
  "Social Worker": "People",
  "Teacher": "People",
  "Life Coach / Mentor": "People",
  "HR Manager": "People",
  "Nurse / Doctor": "People",
  "Writer / Author": "Creative",
  "Graphic Designer": "Creative",
  "Visual Artist / Designer": "Creative",
  "Musician / Performer": "Creative",
  "Photographer": "Creative",
  "Content Creator": "Creative",
  "Entertainer / Actor": "Creative",
};

const OUTLOOK_COLORS = {
  excellent: "var(--success)",
  good: "var(--cat-career)",
  fair: "var(--warning)",
};

export default function CareerPage() {
  const { mbtiScores } = useStore();
  const profile = mbtiScores ? getMBTIProfile(mbtiScores.mbti) : null;
  const careers = profile?.careers ?? [];
  const mbtiType = mbtiScores?.mbti ?? "—";
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = careers.filter((c) => {
    if (filter === "All") return true;
    return CATEGORY_MAP[c.title] === filter;
  });

  return (
    <>
      <Topbar
        title="Career Recommendation"
        subtitle={`Top careers matched to your ${mbtiType} profile`}
      />

      <div className="p-5 md:p-8 max-w-2xl">
        {/* Filter tabs */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium shrink-0 transition-all border ${
                filter === f
                  ? "text-white border-transparent"
                  : "text-text-muted border-border hover:border-border-strong"
              }`}
              style={filter === f ? { background: "var(--brand-gradient)" } : { background: "var(--surface-2)" }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="card divide-y divide-border">
          {filtered.length === 0 && (
            <div className="p-8 text-center text-text-muted text-sm">
              No careers in this category for your profile. Try "All" to see all matches.
            </div>
          )}
          {filtered.map((c, idx) => {
            const Icon = ICONS[c.icon] ?? Code2;
            const details = CAREER_DETAILS[c.title];
            const isOpen = expanded === idx;
            return (
              <div key={c.rank}>
                <div className="p-5 flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--surface-2)" }}
                  >
                    <Icon size={19} style={{ color: "var(--cat-career)" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-medium text-sm">
                        <span className="text-text-faint mr-1">#{c.rank}</span> {c.title}
                      </span>
                      <span
                        className="text-xs font-bold shrink-0"
                        style={{ color: "var(--brand-purple)" }}
                      >
                        {c.match}%
                      </span>
                    </div>
                    <ProgressBar value={c.match} color="var(--cat-career)" height={5} />
                  </div>
                  <button
                    onClick={() => setExpanded(isOpen ? null : idx)}
                    className="btn-secondary text-xs px-3 py-1.5 shrink-0 flex items-center gap-1"
                  >
                    {isOpen ? <><ChevronUp size={12} /> Less</> : <><ChevronDown size={12} /> Details</>}
                  </button>
                </div>

                {/* Expanded detail */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-0">
                    <div className="rounded-xl p-4 space-y-3.5" style={{ background: "var(--surface-2)" }}>
                      {details ? (
                        <>
                          <p className="text-sm text-text-muted leading-relaxed">{details.description}</p>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-center gap-2 text-xs">
                              <DollarSign size={13} style={{ color: "var(--cat-growth)" }} />
                              <span className="text-text-muted">{details.salary}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <TrendingUp size={13} style={{ color: "var(--success)" }} />
                              <span className="text-text-muted">{details.growth}</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-wide text-text-faint mb-2">Key Skills</div>
                            <div className="flex flex-wrap gap-1.5">
                              {details.skills.map((s) => (
                                <span key={s} className="px-2 py-0.5 rounded-full text-[11px]"
                                  style={{ background: "var(--surface)", border: "1px solid var(--border-strong)", color: "var(--text-muted)" }}>
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <Star size={11} style={{ color: OUTLOOK_COLORS[details.outlook] }} />
                            <span style={{ color: OUTLOOK_COLORS[details.outlook] }} className="font-semibold capitalize">
                              {details.outlook} outlook
                            </span>
                          </div>
                        </>
                      ) : (
                        <p className="text-sm text-text-muted">
                          This career aligns well with {mbtiType} strengths. Explore growth roadmaps and skill paths in your Growth section.
                        </p>
                      )}
                      <button
                        onClick={() => window.open(`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(c.title)}`, "_blank")}
                        className="btn-primary text-xs px-4 py-2 inline-flex items-center gap-1.5"
                      >
                        <MapPin size={12} /> Find Jobs on LinkedIn
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!mbtiScores && (
          <div className="mt-4 p-5 card text-center">
            <p className="text-sm text-text-muted mb-3">Take the MBTI test to unlock personalized career matches.</p>
            <a href="/test" className="btn-primary text-sm inline-block px-5 py-2">Take Free Test</a>
          </div>
        )}
      </div>
    </>
  );
}
