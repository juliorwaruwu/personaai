import { Brain } from "lucide-react";

export default function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const box = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const icon = size === "sm" ? 16 : 20;
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${box} rounded-xl flex items-center justify-center shrink-0`}
        style={{ background: "var(--brand-gradient)" }}
      >
        <Brain size={icon} className="text-white" strokeWidth={2.25} />
      </div>
      <div className="leading-tight">
        <div className="font-display font-bold text-[15px] tracking-tight">
          PERSONA<span className="text-gradient">AI</span>
        </div>
        <div className="text-[10px] text-text-muted -mt-0.5 hidden sm:block">
          AI Personality Ecosystem
        </div>
      </div>
    </div>
  );
}
