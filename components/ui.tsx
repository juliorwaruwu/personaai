export function ProgressBar({
  value,
  color = "var(--brand-purple)",
  track = "var(--surface-2)",
  height = 8,
}: {
  value: number;
  color?: string;
  track?: string;
  height?: number;
}) {
  return (
    <div
      className="w-full rounded-full overflow-hidden"
      style={{ background: track, height }}
    >
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }}
      />
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta?: string;
}) {
  return (
    <div className="card p-4">
      <div className="text-xs text-text-muted mb-1.5">{label}</div>
      <div className="flex items-baseline gap-2 flex-wrap">
        <div className="font-display font-bold text-xl">{value}</div>
        {delta && (
          <span className="text-xs font-medium" style={{ color: "var(--success)" }}>
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}

export function Pill({
  children,
  color = "var(--brand-purple)",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium"
      style={{ background: `color-mix(in srgb, ${color} 16%, transparent)`, color }}
    >
      {children}
    </span>
  );
}

export function TraitBar({
  code,
  label,
  value,
}: {
  code: string;
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span
            className="w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-bold"
            style={{ background: "var(--surface-2)", color: "var(--brand-purple)" }}
          >
            {code}
          </span>
          <span className="text-sm text-text-muted">{label}</span>
        </div>
        <span className="text-sm font-semibold">{value}%</span>
      </div>
      <ProgressBar value={value} />
    </div>
  );
}

export function SectionLabel({
  color,
  children,
}: {
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
      <span
        className="text-[11px] font-bold tracking-wider uppercase"
        style={{ color }}
      >
        {children}
      </span>
    </div>
  );
}
