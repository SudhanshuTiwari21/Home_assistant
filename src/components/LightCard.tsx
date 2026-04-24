import { Lightbulb, Power, Sun, Palette } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import type { LightEntity } from "../types";
import { useHA } from "../store";

const COLOR_SWATCHES = [
  "#ffffff",
  "#ffd9a8",
  "#ffb86b",
  "#ff7a59",
  "#ff5a8a",
  "#b768ff",
  "#5093ff",
  "#3cbfff",
  "#5be4a3",
  "#ffe45e",
];

export default function LightCard({ light }: { light: LightEntity }) {
  const { toggleLight, setBrightness, setColor, setColorTemp } = useHA();
  const [showColors, setShowColors] = useState(false);
  const tint = light.on ? light.color : "rgba(255,255,255,0.10)";
  const intensity = light.on ? Math.max(0.25, light.brightness / 100) : 0;

  return (
    <div
      className={clsx(
        "card relative overflow-hidden p-4 transition",
        light.on ? "shadow-[0_18px_60px_-25px_rgba(80,147,255,0.45)]" : ""
      )}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(120% 80% at 100% 0%, ${tint}28, transparent 60%)`,
          opacity: intensity,
          transition: "opacity 0.4s",
        }}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="grid h-11 w-11 place-items-center rounded-xl border"
            style={{
              background: light.on
                ? `linear-gradient(135deg, ${light.color}40, ${light.color}10)`
                : "rgba(255,255,255,0.04)",
              borderColor: light.on
                ? `${light.color}55`
                : "rgba(255,255,255,0.08)",
            }}
          >
            <Lightbulb
              size={20}
              className={light.on ? "text-white" : "text-ink-400"}
              style={{ filter: light.on ? `drop-shadow(0 0 8px ${light.color})` : undefined }}
            />
          </div>
          <div>
            <div className="text-[13.5px] font-medium text-white">{light.name}</div>
            <div className="mt-0.5 text-[11px] text-ink-400">
              {light.on ? `${light.brightness}% · ${light.colorTemp}K` : "Off"}
            </div>
          </div>
        </div>

        <button
          onClick={() => toggleLight(light.id)}
          className={clsx(
            "grid h-9 w-9 place-items-center rounded-xl border transition",
            light.on
              ? "border-accent-500/40 bg-accent-500/15 text-accent-200 shadow-[0_0_24px_rgba(80,147,255,0.35)]"
              : "border-white/10 bg-white/5 text-ink-300 hover:text-white"
          )}
          aria-label="Toggle light"
        >
          <Power size={15} />
        </button>
      </div>

      <div className="relative mt-5 space-y-3">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-ink-400">
            <span className="inline-flex items-center gap-1.5">
              <Sun size={12} /> Brightness
            </span>
            <span className="font-medium text-ink-200">{light.brightness}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={light.brightness}
            onChange={(e) => setBrightness(light.id, +e.target.value)}
            className="ha-slider"
            disabled={!light.on}
            style={{ opacity: light.on ? 1 : 0.5 }}
          />
        </div>

        {light.supportsColor && (
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[11px] text-ink-400">
              <span className="inline-flex items-center gap-1.5">
                <Palette size={12} /> Tone
              </span>
              <button
                onClick={() => setShowColors((v) => !v)}
                className="text-ink-300 hover:text-white"
              >
                {showColors ? "Hide" : "Pick color"}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="h-6 w-6 rounded-full border border-white/10 shadow-inner"
                style={{ background: light.color }}
              />
              <input
                type="range"
                min={2200}
                max={6500}
                step={100}
                value={light.colorTemp}
                onChange={(e) => setColorTemp(light.id, +e.target.value)}
                className="ha-slider"
                disabled={!light.on}
                style={{
                  background:
                    "linear-gradient(90deg, #ffb46b 0%, #ffd9a8 35%, #ffffff 60%, #cfe4ff 100%)",
                  opacity: light.on ? 1 : 0.5,
                }}
              />
            </div>

            {showColors && (
              <div className="mt-3 flex flex-wrap gap-2">
                {COLOR_SWATCHES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(light.id, c)}
                    className={clsx(
                      "h-7 w-7 rounded-full border transition hover:scale-110",
                      light.color === c
                        ? "border-white ring-2 ring-white/40"
                        : "border-white/10"
                    )}
                    style={{ background: c }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
