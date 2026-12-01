// components/project/ui.jsx
// Small shared pieces for the project page. No client code here.

export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }) {
  return (
    <p className={`text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--brown-soft)] ${className}`}>
      {children}
    </p>
  );
}

export function SectionTitle({ eyebrow, id, children }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.75rem)] leading-[1.02] tracking-[-0.02em]">
        {children}
      </h2>
    </div>
  );
}

const STATUS_COLORS = {
  Live: "#4f7a3a",
  "In progress": "#b8862b",
  Planned: "#3F5448",
  Archived: "#9AA89F",
};

export function StatusBadge({ status }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--cream-light)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--brown)]">
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: STATUS_COLORS[status] ?? "#3F5448" }} />
      {status}
    </span>
  );
}

export function Pill({ children }) {
  return (
    <span className="rounded-full bg-[var(--brown)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--cream-light)]">
      {children}
    </span>
  );
}

export function Chip({ children }) {
  return (
    <span className="rounded-[3px] border border-[var(--line)] bg-white/60 px-2 py-0.5 text-[11px] leading-5 text-[var(--brown)]">
      {children}
    </span>
  );
}