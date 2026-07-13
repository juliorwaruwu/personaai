"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Trash2, Lightbulb, Zap } from "lucide-react";
import Topbar from "@/components/Topbar";
import { useStore } from "@/lib/store";
import { getMBTIProfile } from "@/lib/mbti-engine";

type Msg = { from: "user" | "ai"; text: string; ts: Date };

// ── Smart AI response engine ──────────────────────────────────────────────────
function generateReply(input: string, mbtiType: string, profileLabel: string): string {
  const lower = input.toLowerCase();
  const type = mbtiType.toUpperCase();

  // Career
  if (/career|job|work|profession|salary|employ|intern/.test(lower)) {
    const careerMap: Record<string, string> = {
      INTJ: "As an INTJ, you excel in roles that reward strategic thinking and autonomy — consider software engineering, data science, or systems architecture. Look for companies that value depth over breadth.",
      INTP: "INTPs thrive in research-heavy or creative technical roles. Consider AI/ML research, software development, or academia. Avoid overly structured environments.",
      ENTJ: "ENTJs are built for leadership. Consider executive roles, consulting, or entrepreneurship. Your strength is rallying others around a bold vision.",
      ENTP: "ENTPs do best in dynamic, idea-driven environments — startups, law, marketing strategy, or product management. Find a role that rewards quick thinking.",
      INFJ: "INFJs flourish in roles with meaning and impact — counseling, UX research, writing, or nonprofit leadership. Avoid soulless corporate grind.",
      INFP: "INFPs thrive when their work feels meaningful. Consider writing, design, psychology, or education. Look for mission-driven organizations.",
      ENFJ: "ENFJs are born coaches and leaders. Teaching, HR, coaching, and public relations align perfectly with your strengths.",
      ENFP: "ENFPs love variety and people. Consider content creation, marketing, journalism, or counseling. You need creative freedom to shine.",
      ISTJ: "ISTJs are highly reliable in structured roles — accounting, project management, law, or data administration. Companies love your consistency.",
      ISFJ: "ISFJs shine in caregiving and support roles — healthcare, education, social work, or administrative management.",
      ESTJ: "ESTJs excel in operations, management, and leadership roles. Your organizational skills and work ethic make you a natural executive.",
      ESFJ: "ESFJs thrive in people-oriented roles — event coordination, healthcare, teaching, or sales. You build strong teams and loyal clients.",
      ISTP: "ISTPs are excellent engineers, mechanics, analysts, or technical specialists. You solve problems hands-on better than anyone.",
      ISFP: "ISFPs thrive in artistic or practical roles — design, music, photography, or hands-on crafts. Trust your aesthetic sense.",
      ESTP: "ESTPs excel in high-energy, results-oriented roles — sales, entrepreneurship, trading, or athletics.",
      ESFP: "ESFPs shine in entertainment, event planning, or public relations — anywhere your energy and warmth can radiate.",
    };
    return careerMap[type] ?? `Based on your ${type} profile, look for roles that align with your natural strengths. Check your Career page for specific recommendations personalized to your type.`;
  }

  // Stress / anxiety
  if (/stress|anxious|overwhelm|burnout|tired|exhaust|worry/.test(lower)) {
    const stressMap: Record<string, string> = {
      INTJ: "When stressed, INTJs tend to spiral into catastrophic thinking. Ground yourself: write out your worst-case scenario, then your best-case, then the most likely reality. Action beats anxiety.",
      INTP: "INTPs under stress get scattered and stuck in analysis loops. Set a timer for 25 minutes and commit to ONE task. The momentum will break the freeze.",
      ENTJ: "ENTJs internalize pressure and push harder — which backfires. Schedule a recovery block today. Rest is not lost productivity; it's investment.",
      ENTP: "ENTPs burn out when forced into routine without stimulation. Shake up your environment — change your workspace, take a walk, or find a new angle on your problem.",
      INFJ: "INFJs absorb others' stress deeply. Create a boundary ritual — a physical action (walk, journaling) that signals the transition from 'others' time to 'my' time.",
      INFP: "INFPs stress when values conflict with reality. Reconnect with your 'why' — write a page about what matters most. Then take one small aligned action.",
      ENFJ: "ENFJs get overwhelmed serving others while ignoring their own needs. Say no to one thing today. Your health enables your impact.",
      ENFP: "ENFPs stress when scattered. Pick just ONE thing to complete fully today. The satisfaction will re-energize you.",
      default: `${type}s handle stress differently — the key is to notice your pattern: do you push through or shut down? Either way, create small recovery rituals and protect your energy.`,
    };
    return stressMap[type] ?? stressMap["default"];
  }

  // Relationship
  if (/relationship|love|partner|dating|friend|social|connect/.test(lower)) {
    const relMap: Record<string, string> = {
      INTJ: "INTJs need deep, meaningful connection over breadth. Be upfront about your directness — the right people will respect it. Your best matches value intellectual depth: ENFP, ENTP, INFJ.",
      INTP: "INTPs often struggle to express emotions verbally — try writing them instead. Your best connections happen with people who appreciate your depth: ENTJ, INFJ, ENFP.",
      ENTJ: "ENTJs lead with competence, but relationships need vulnerability too. Practice sharing feelings, not just opinions. Strong matches: INFP, INTP, ISFP.",
      ENTP: "ENTPs attract through wit and ideas. Build depth by choosing to listen more than you debate with people you care about. Great matches: INFJ, INTJ, ENFJ.",
      INFJ: "INFJs give deeply but rarely share their own needs. Practice asking for what you need directly — the right people can handle it. Try: ENFP, ENTP, INTJ.",
      INFP: "INFPs love deeply and feel deeply. Protect your heart by ensuring relationships are reciprocal. Look for partners who match your authenticity: ENFJ, INFJ, ENTJ.",
      default: `As a ${type}, your relationship strengths include genuine care and connection. Focus on communicating your needs clearly and understanding your partner's love language.`,
    };
    return relMap[type] ?? relMap["default"];
  }

  // Productivity / focus
  if (/productiv|focus|concentrat|habit|routine|discipline|motiv/.test(lower)) {
    const prodMap: Record<string, string> = {
      INTJ: "INTJs do best with deep-work blocks of 2–3 hours, minimal interruptions, and clear goals. Use time-boxing and treat your calendar as code — non-negotiable.",
      INTP: "INTPs struggle with self-imposed deadlines. Make yourself accountable to someone else. The Pomodoro technique works well — 25 min sprints, 5 min breaks.",
      ENTJ: "ENTJs thrive on high-stakes goals. If you're unmotivated, the goal isn't ambitious enough. Raise the bar and share your commitment publicly.",
      ENTP: "ENTPs need novelty to stay engaged. Gamify your work, time yourself, or work in new locations. Avoid long stretches of repetitive tasks.",
      INFJ: "INFJs need meaning to stay motivated. Reconnect every morning with WHY you're doing what you're doing. Vision boards and journaling keep you anchored.",
      INFP: "INFPs get energized by purpose. If a task feels meaningless, find the 'micro-meaning' in it — how does it contribute to something you care about?",
      default: `For ${type}s, building a consistent morning routine that aligns with your natural energy peaks will dramatically boost your productivity. Start small — one habit at a time.`,
    };
    return prodMap[type] ?? prodMap["default"];
  }

  // Strengths / weaknesses
  if (/strength|weakness|improve|grow|better|skill/.test(lower)) {
    return `As a ${type} ${profileLabel}, your core strengths include analytical depth and pattern recognition. To grow: focus on the areas your type typically struggles with — for ${type}, that often means ${
      ["INTJ","INTP","ENTJ","ENTP"].includes(type) ? "emotional expression and active listening" :
      ["INFJ","INFP","ENFJ","ENFP"].includes(type) ? "setting firm boundaries and making hard decisions" :
      "adapting to change and embracing new perspectives"
    }. Check your Personality Report for a full breakdown.`;
  }

  // Hello / greeting
  if (/^(hi|hello|hey|sup|yo|hola|greet)/.test(lower.trim())) {
    return `Hey! I'm your AI coach, calibrated for your ${type} ${profileLabel} personality. What would you like to work on today? Career, relationships, productivity, stress, or something else?`;
  }

  // Learning
  if (/learn|study|course|book|read|education/.test(lower)) {
    return `${type}s learn best through ${
      ["INTJ","INTP"].includes(type) ? "deep, self-directed study with clear frameworks and first-principles thinking. Try: long-form books, documentation, and structured projects." :
      ["ENTJ","ENTP"].includes(type) ? "debates, case studies, and cross-domain exploration. Try: podcasts, courses with real-world application, and teaching others." :
      ["INFJ","INFP"].includes(type) ? "narrative and meaning-making. Try: biographies, novels with depth, and reflective journaling after learning." :
      ["ENFJ","ENFP"].includes(type) ? "collaborative and experiential learning. Try: group study, teaching, workshops, and applied projects." :
      "structured, practical, step-by-step content. Try: tutorials, checklists, and learning by doing."
    } What subject are you diving into?`;
  }

  // Default thoughtful reply
  const defaults = [
    `Great question for a ${type}. Let me think through this with you: what's the core outcome you want from this? Once we're clear on the goal, the path becomes obvious.`,
    `Based on your ${type} ${profileLabel} profile, your instinct here is worth trusting. Describe what's holding you back and we'll break it into actionable steps.`,
    `${type}s are built for this kind of challenge. The question isn't whether you can — it's whether you have a clear enough plan. Tell me more about the situation.`,
    `That's something many ${type}s wrestle with. The pattern I see: your analytical strength can sometimes create decision paralysis. What's the smallest next step you could take right now?`,
  ];
  return defaults[Math.floor(Math.random() * defaults.length)];
}

const QUICK_PROMPTS = [
  "What career suits me best?",
  "How do I deal with stress?",
  "How can I be more productive?",
  "What are my biggest weaknesses?",
  "How do I improve my relationships?",
  "What should I learn next?",
];

export default function CoachPage() {
  const { mbtiScores, settings, addXP } = useStore();
  const profile = mbtiScores ? getMBTIProfile(mbtiScores.mbti) : null;
  const mbtiType = mbtiScores?.mbti ?? "INTJ";
  const profileLabel = profile?.label ?? "Architect";

  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "ai",
      text: `Hi ${settings.name}! 👋 I'm your AI coach, personalized for your ${mbtiType} ${profileLabel} personality type. I can help with career guidance, relationships, productivity, stress, and growth. What's on your mind?`,
      ts: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function send(text?: string) {
    const msg = text ?? input;
    if (!msg.trim()) return;
    const userMsg: Msg = { from: "user", text: msg, ts: new Date() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    addXP(5);

    const delay = 800 + Math.random() * 1000;
    setTimeout(() => {
      const reply = generateReply(msg, mbtiType, profileLabel);
      setTyping(false);
      setMessages((m) => [...m, { from: "ai", text: reply, ts: new Date() }]);
    }, delay);
  }

  function clearChat() {
    setMessages([{
      from: "ai",
      text: `Chat cleared. I'm still here, ${settings.name}. What would you like to explore?`,
      ts: new Date(),
    }]);
  }

  const fmt = (d: Date) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <Topbar
        title="AI Personality Coach"
        subtitle={`Personalized for ${mbtiType} · ${profileLabel}`}
      />

      <div className="flex flex-col h-[calc(100vh-73px)]">
        {/* Quick prompts bar */}
        <div className="px-5 py-3 border-b border-border flex items-center gap-2 overflow-x-auto shrink-0">
          <Lightbulb size={14} className="text-text-faint shrink-0" />
          <div className="flex gap-2">
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="shrink-0 px-3 py-1 rounded-full text-xs border border-border hover:border-border-strong text-text-muted hover:text-text transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 md:p-8 space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-3 ${m.from === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              {m.from === "ai" && (
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-xs text-white shrink-0 mt-0.5"
                  style={{ background: "var(--brand-gradient)" }}
                >
                  ✦
                </div>
              )}
              <div className={`max-w-[78%] flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}>
                <div
                  className="px-4 py-3 rounded-2xl text-sm leading-relaxed"
                  style={
                    m.from === "user"
                      ? { background: "var(--brand-gradient)", color: "white", borderBottomRightRadius: 4 }
                      : { background: "var(--surface-2)", borderBottomLeftRadius: 4 }
                  }
                >
                  {m.text}
                </div>
                <div className="text-[10px] text-text-faint mt-1">{fmt(m.ts)}</div>
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex gap-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs text-white shrink-0"
                style={{ background: "var(--brand-gradient)" }}
              >
                ✦
              </div>
              <div className="px-4 py-3 rounded-2xl rounded-bl-sm" style={{ background: "var(--surface-2)" }}>
                <div className="flex items-center gap-1">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{
                        background: "var(--text-faint)",
                        animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border flex items-center gap-3 shrink-0" style={{ background: "var(--bg-elevated)" }}>
          <button
            onClick={clearChat}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-text-faint hover:text-text-muted transition-colors shrink-0"
            title="Clear chat"
          >
            <Trash2 size={16} />
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
            placeholder="Ask anything about your personality, career, or growth..."
            className="flex-1 rounded-xl px-4 py-3 text-sm outline-none focus:border-border-strong transition-colors border border-border"
            style={{ background: "var(--surface-2)" }}
          />
          <button
            onClick={() => send()}
            disabled={!input.trim()}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 disabled:opacity-40 transition-opacity"
            style={{ background: "var(--brand-gradient)" }}
          >
            <Send size={16} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  );
}
