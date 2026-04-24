import { Fan, Power, Snowflake, Flame, RefreshCw, Wind, ThermometerSun } from "lucide-react";
import clsx from "clsx";
import type { ClimateEntity, ClimateMode } from "../types";
import { useHA } from "../store";
import { useId } from "react";

const MODES: Array<{ id: ClimateMode; label: string; icon: typeof Snowflake }> = [
  { id: "cool", label: "Cool", icon: Snowflake },
  { id: "heat", label: "Heat", icon: Flame },
  { id: "auto", label: "Auto", icon: RefreshCw },
  { id: "fan", label: "Fan", icon: Wind },
];

const FANS: ClimateEntity["fanSpeed"][] = ["auto", "low", "med", "high"];

export default function ClimateCard({ climate }: { climate: ClimateEntity }) {
  const { toggleClimate, setClimateMode, setTargetTemp, setFanSpeed } = useHA();
  const gradId = useId();
  const min = 16;
  const max = 30;
  const pct = (climate.targetTemp - min) / (max - min);

  const r = 78;
  const c = 2 * Math.PI * r;
  const dash = c * 0.78;
  const offset = dash * (1 - pct);

  const accent =
    climate.mode === "cool"
      ? "#3cbfff"
      : climate.mode === "heat"
      ? "#ff9a3d"
      : climate.mode === "fan"
      ? "#a8b3cf"
      : "#5093ff";

  return (
    <div className="card relative overflow-hidden p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="grid h-11 w-11 place-items-center rounded-xl border"
            style={{
              borderColor: `${accent}55`,
              background: `linear-gradient(135deg, ${accent}28, ${accent}08)`,
            }}
          >
            <ThermometerSun size={20} className="text-white" />
          </div>
          <div>
            <div className="text-[13.5px] font-medium text-white">{climate.name}</div>
            <div className="mt-0.5 text-[11px] text-ink-400">
              {climate.on ? `${climate.mode.toUpperCase()} · Fan ${climate.fanSpeed}` : "Off"}
            </div>
          </div>
        </div>
        <button
          onClick={() => toggleClimate(climate.id)}
          className={clsx(
            "grid h-9 w-9 place-items-center rounded-xl border transition",
            climate.on
              ? "border-accent-500/40 bg-accent-500/15 text-accent-200 shadow-[0_0_24px_rgba(80,147,255,0.35)]"
              : "border-white/10 bg-white/5 text-ink-300 hover:text-white"
          )}
        >
          <Power size={15} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[auto,1fr] lg:items-center">
        <div className="relative h-[180px] w-[180px]">
          <svg viewBox="0 0 200 200" className="h-full w-full -rotate-[140deg]">
            <defs>
              <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="1" />
                <stop offset="100%" stopColor="#5093ff" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="14"
              strokeDasharray={`${dash} ${c}`}
              strokeLinecap="round"
            />
            <circle
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="14"
              strokeDasharray={`${dash} ${c}`}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{
                transition: "stroke-dashoffset 0.4s ease",
                filter: `drop-shadow(0 0 14px ${accent}55)`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-[10px] uppercase tracking-[0.18em] text-ink-400">
              Target
            </div>
            <div className="heading text-[44px] leading-none">
              {climate.targetTemp}
              <span className="ml-0.5 text-[16px] text-ink-300">°C</span>
            </div>
            <div className="mt-1 text-[11px] text-ink-300">
              now {climate.currentTemp.toFixed(1)}°C · {climate.humidity}%
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTargetTemp(climate.id, climate.targetTemp - 1)}
              className="btn-ghost h-9 w-9 p-0 text-lg"
            >
              −
            </button>
            <input
              type="range"
              min={min}
              max={max}
              value={climate.targetTemp}
              onChange={(e) => setTargetTemp(climate.id, +e.target.value)}
              className="ha-slider"
              disabled={!climate.on}
            />
            <button
              onClick={() => setTargetTemp(climate.id, climate.targetTemp + 1)}
              className="btn-ghost h-9 w-9 p-0 text-lg"
            >
              +
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = climate.mode === m.id && climate.on;
              return (
                <button
                  key={m.id}
                  onClick={() => setClimateMode(climate.id, m.id)}
                  className={clsx(
                    "flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-[10.5px] transition",
                    active
                      ? "border-accent-500/40 bg-accent-500/15 text-white"
                      : "border-white/[0.06] bg-white/[0.02] text-ink-300 hover:text-white hover:bg-white/[0.05]"
                  )}
                >
                  <Icon size={14} />
                  {m.label}
                </button>
              );
            })}
          </div>

          <div>
            <div className="mb-1 flex items-center gap-1.5 text-[11px] text-ink-400">
              <Fan size={12} /> Fan Speed
            </div>
            <div className="grid grid-cols-2 gap-2">
              {FANS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFanSpeed(climate.id, f)}
                  className={clsx(
                    "rounded-lg border px-3 py-2 text-[12px] font-semibold uppercase tracking-[0.04em] transition",
                    climate.fanSpeed === f
                      ? "border-cool-500/40 bg-cool-500/10 text-white"
                      : "border-white/[0.06] bg-white/[0.02] text-ink-300 hover:text-white hover:bg-white/[0.05]"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
