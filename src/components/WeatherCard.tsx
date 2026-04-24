import {
  Cloud,
  CloudRain,
  CloudSun,
  Droplets,
  Moon,
  Sun,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { useHA } from "../store";
import type { WeatherState } from "../types";

const ICONS: Record<WeatherState["conditionKey"], LucideIcon> = {
  "clear-day": Sun,
  "clear-night": Moon,
  "partly-cloudy": CloudSun,
  cloudy: Cloud,
  rain: CloudRain,
};

export default function WeatherCard() {
  const w = useHA((s) => s.weather);
  const Icon = ICONS[w.conditionKey];
  return (
    <div className="card relative overflow-hidden p-4">
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-accent-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-warm-500/10 blur-3xl" />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Outside
          </div>
          <div className="heading text-base">{w.city}</div>
          <div className="mt-3 flex items-end gap-2">
            <div className="heading text-5xl leading-none">{w.tempC}°</div>
            <div className="pb-1 text-[12px] text-ink-300">
              feels {w.feelsLikeC}° · H {w.high}° / L {w.low}°
            </div>
          </div>
          <div className="mt-1 text-[12px] text-ink-200">{w.conditionLabel}</div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-ink-300">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-2 py-1">
              <Droplets size={12} /> {w.humidity}%
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-2 py-1">
              <Wind size={12} /> {w.wind} km/h
            </span>
          </div>
        </div>
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/[0.05] text-warm-400">
          <Icon size={28} />
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-5 gap-1">
        {w.forecast.map((d) => {
          const I = ICONS[d.conditionKey];
          return (
            <div
              key={d.day}
              className="flex flex-col items-center gap-1 rounded-lg border border-white/[0.04] bg-white/[0.02] px-1 py-2"
            >
              <div className="text-[10px] uppercase tracking-wider text-ink-400">
                {d.day}
              </div>
              <I size={14} className="text-ink-200" />
              <div className="text-[11px] text-white">
                {d.high}°<span className="text-ink-400">/{d.low}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
