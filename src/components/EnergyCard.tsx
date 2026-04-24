import { Bolt, TrendingDown, TrendingUp } from "lucide-react";
import { useHA } from "../store";

export default function EnergyCard() {
  const energy = useHA((s) => s.energy);
  const max = Math.max(...energy.map((e) => e.watts));
  const total = Math.round(energy.reduce((a, e) => a + e.watts, 0) / 1000);
  const now = energy[new Date().getHours()] ?? energy[12];
  const trend = now.watts > 300 ? "up" : "down";

  // build polyline points (200x60 viewBox)
  const points = energy
    .map((e, i) => {
      const x = (i / (energy.length - 1)) * 200;
      const y = 60 - (e.watts / max) * 55 - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="card p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Energy Today
          </div>
          <div className="heading text-base">Live consumption</div>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-300">
          <Bolt size={18} />
        </div>
      </div>

      <div className="mt-3 flex items-end gap-3">
        <div className="heading text-3xl leading-none">{now.watts} W</div>
        <div
          className={`mb-0.5 flex items-center gap-1 text-[11px] ${
            trend === "up" ? "text-rose-300" : "text-emerald-300"
          }`}
        >
          {trend === "up" ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trend === "up" ? "above avg" : "efficient"}
        </div>
      </div>

      <svg viewBox="0 0 200 60" className="mt-3 h-[80px] w-full">
        <defs>
          <linearGradient id="enFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5093ff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#5093ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline
          points={`0,60 ${points} 200,60`}
          fill="url(#enFill)"
          stroke="none"
        />
        <polyline
          points={points}
          fill="none"
          stroke="#5093ff"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>

      <div className="mt-2 flex items-center justify-between text-[11px] text-ink-400">
        <span>00:00</span>
        <span>Total today: {total} kWh</span>
        <span>23:00</span>
      </div>
    </div>
  );
}
