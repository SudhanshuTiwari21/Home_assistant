import { ShieldCheck, ShieldOff, Lock, Unlock, AlertTriangle } from "lucide-react";
import clsx from "clsx";
import { useHA } from "../store";

export default function SecurityCard() {
  const armed = useHA((s) => s.alarmArmed);
  const setAlarm = useHA((s) => s.setAlarm);
  const cameras = useHA((s) => s.cameras);
  const recording = cameras.filter((c) => c.recording).length;
  const motion = cameras.some((c) => c.motion);

  return (
    <div className="card p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Security
          </div>
          <div className="heading text-base">House perimeter</div>
        </div>
        <div
          className={clsx(
            "grid h-10 w-10 place-items-center rounded-xl",
            armed
              ? "bg-emerald-500/10 text-emerald-300"
              : "bg-amber-500/10 text-amber-300"
          )}
        >
          {armed ? <ShieldCheck size={18} /> : <ShieldOff size={18} />}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <button
          onClick={() => setAlarm(!armed)}
          className={clsx(
            "btn flex-1",
            armed
              ? "bg-emerald-500/15 text-emerald-200 border border-emerald-400/30"
              : "btn-primary"
          )}
        >
          {armed ? <Unlock size={14} /> : <Lock size={14} />}
          {armed ? "Disarm system" : "Arm system"}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <Mini label="Cameras" value={cameras.length} hint="online" tone="cool" />
        <Mini label="Recording" value={recording} hint="now" tone="accent" />
        <Mini
          label="Motion"
          value={motion ? "1" : "0"}
          hint={motion ? "active" : "clear"}
          tone={motion ? "warn" : "ok"}
        />
      </div>

      {motion && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-[11.5px] text-amber-200">
          <AlertTriangle size={13} /> Motion detected in Kitchen
        </div>
      )}
    </div>
  );
}

function Mini({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string | number;
  hint: string;
  tone: "warn" | "ok" | "accent" | "cool";
}) {
  const dot =
    tone === "warn"
      ? "bg-amber-400"
      : tone === "ok"
      ? "bg-emerald-400"
      : tone === "accent"
      ? "bg-accent-400"
      : "bg-cool-400";
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2">
      <div className="flex items-center justify-center gap-1.5">
        <span className={clsx("h-1.5 w-1.5 rounded-full", dot)} />
        <span className="text-[10px] uppercase tracking-wider text-ink-400">
          {label}
        </span>
      </div>
      <div className="heading mt-0.5 text-base leading-none">{value}</div>
      <div className="mt-0.5 text-[10px] text-ink-400">{hint}</div>
    </div>
  );
}
