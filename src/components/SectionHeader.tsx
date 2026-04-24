import type { ReactNode } from "react";

export default function SectionHeader({
  eyebrow,
  title,
  right,
}: {
  eyebrow: string;
  title: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
          {eyebrow}
        </div>
        <div className="heading text-base">{title}</div>
      </div>
      {right}
    </div>
  );
}
