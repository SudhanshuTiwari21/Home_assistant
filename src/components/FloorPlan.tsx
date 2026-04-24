import { motion } from "framer-motion";
import { Camera, Lightbulb, ThermometerSun, Wifi } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { RoomId } from "../types";
import { useHA } from "../store";

type RoomShape = {
  id: RoomId;
  label: string;
  // SVG rect coords in 800x500 viewbox
  x: number;
  y: number;
  w: number;
  h: number;
  href: string;
};

const ROOMS: RoomShape[] = [
  { id: "living_room", label: "Living Room", x: 40, y: 40, w: 460, h: 280, href: "/living-room" },
  { id: "bedroom", label: "Bedroom", x: 520, y: 40, w: 240, h: 280, href: "/bedroom" },
  { id: "kitchen", label: "Kitchen", x: 40, y: 340, w: 720, h: 120, href: "/kitchen" },
];

export default function FloorPlan() {
  const lights = useHA((s) => s.lights);
  const climate = useHA((s) => s.climate);
  const cameras = useHA((s) => s.cameras);
  const nav = useNavigate();

  const stateFor = (room: RoomId) => {
    const roomLights = lights.filter((l) => l.room === room);
    const onCount = roomLights.filter((l) => l.on).length;
    const intensity =
      roomLights.length > 0
        ? roomLights.reduce((a, l) => a + (l.on ? l.brightness : 0), 0) /
          roomLights.length /
          100
        : 0;
    const tone = roomLights.find((l) => l.on)?.color ?? "#5093ff";
    const climateEntity = climate.find((c) => c.room === room);
    const cam = cameras.find((c) => c.room === room);
    return { onCount, intensity, tone, climateEntity, cam, totalLights: roomLights.length };
  };

  return (
    <div className="card relative overflow-hidden p-4 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Live Floor Plan
          </div>
          <div className="heading text-xl">Your Home, at a Glance</div>
          <div className="mt-1 text-sm text-ink-300">
            Tap any room to control its lights, climate and cameras.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-300">
          <Legend dot="bg-warm-500" label="Lights" />
          <Legend dot="bg-cool-500" label="Climate" />
          <Legend dot="bg-accent-400" label="Cameras" />
        </div>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br from-ink-900/80 to-ink-950/80 p-2 sm:p-4">
        <svg
          viewBox="0 0 800 500"
          className="block h-auto w-full"
          role="img"
          aria-label="Apartment floor plan"
        >
          <defs>
            <radialGradient id="roomGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="0.45" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="floor" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#0f1426" />
              <stop offset="100%" stopColor="#0a0e1c" />
            </linearGradient>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect x="0" y="0" width="800" height="500" fill="url(#floor)" />
          <rect x="0" y="0" width="800" height="500" fill="url(#grid)" />

          {/* House outline */}
          <rect
            x="20"
            y="20"
            width="760"
            height="460"
            rx="22"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2"
          />

          {/* Internal walls */}
          <line x1="500" y1="40" x2="500" y2="320" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />
          <line x1="40" y1="320" x2="760" y2="320" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />

          {/* Door gaps */}
          <line x1="500" y1="180" x2="500" y2="220" stroke="#06080f" strokeWidth="3" />
          <line x1="280" y1="320" x2="320" y2="320" stroke="#06080f" strokeWidth="3" />
          <line x1="600" y1="320" x2="640" y2="320" stroke="#06080f" strokeWidth="3" />

          {ROOMS.map((room) => {
            const s = stateFor(room.id);
            const glowOpacity = s.onCount > 0 ? 0.1 + s.intensity * 0.18 : 0;
            const innerPad = 18;
            return (
              <g
                key={room.id}
                onClick={() => nav(room.href)}
                style={{ cursor: "pointer" }}
                className="group"
              >
                {/* Soft inner glow, contained inside the room rect */}
                <rect
                  x={room.x + innerPad}
                  y={room.y + innerPad}
                  width={room.w - innerPad * 2}
                  height={room.h - innerPad * 2}
                  rx={10}
                  fill={s.tone}
                  opacity={glowOpacity}
                  style={{
                    filter: "blur(18px)",
                    mixBlendMode: "screen",
                    transition: "opacity 0.6s",
                  }}
                />
                {/* Room rect */}
                <rect
                  x={room.x}
                  y={room.y}
                  width={room.w}
                  height={room.h}
                  rx={14}
                  fill="rgba(255,255,255,0.02)"
                  stroke={s.onCount > 0 ? `${s.tone}40` : "rgba(255,255,255,0.10)"}
                  strokeWidth="1.5"
                  className="transition group-hover:fill-white/[0.04]"
                />

                {/* Room label */}
                <text
                  x={room.x + 16}
                  y={room.y + 28}
                  fill="white"
                  fontSize="14"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                >
                  {room.label}
                </text>
                <text
                  x={room.x + 16}
                  y={room.y + 46}
                  fill="rgba(255,255,255,0.55)"
                  fontSize="11"
                >
                  {s.onCount}/{s.totalLights} lights ·{" "}
                  {s.climateEntity ? `${s.climateEntity.currentTemp.toFixed(1)}°C` : "-"}
                </text>

                {/* Light bulb glyph in center */}
                <g
                  transform={`translate(${room.x + room.w / 2 - 14}, ${
                    room.y + room.h / 2 - 14
                  })`}
                  opacity={s.onCount > 0 ? 0.85 : 0.25}
                >
                  <circle
                    cx="14"
                    cy="14"
                    r="22"
                    fill={s.tone}
                    opacity={s.onCount > 0 ? 0.18 : 0}
                    style={{ filter: "blur(6px)" }}
                  />
                  <circle
                    cx="14"
                    cy="14"
                    r="11"
                    fill="rgba(255,255,255,0.04)"
                    stroke={s.onCount > 0 ? s.tone : "rgba(255,255,255,0.18)"}
                    strokeWidth="1.2"
                  />
                  <path
                    d="M14 7 a4 4 0 0 1 4 4 c0 2 -1 3 -2 4 v1.5 h-4 V15 c-1 -1 -2 -2 -2 -4 a4 4 0 0 1 4 -4z M12 18 h4"
                    fill={s.onCount > 0 ? s.tone : "rgba(255,255,255,0.4)"}
                    opacity="0.95"
                  />
                </g>

                {/* Device dots */}
                <g>
                  <circle
                    cx={room.x + 20}
                    cy={room.y + room.h - 20}
                    r="5"
                    fill={s.onCount > 0 ? s.tone : "rgba(255,255,255,0.18)"}
                    style={{ filter: s.onCount > 0 ? "drop-shadow(0 0 6px currentColor)" : undefined }}
                  />
                  <circle
                    cx={room.x + 38}
                    cy={room.y + room.h - 20}
                    r="5"
                    fill={s.climateEntity?.on ? "#3cbfff" : "rgba(255,255,255,0.18)"}
                  />
                  <circle
                    cx={room.x + 56}
                    cy={room.y + room.h - 20}
                    r="5"
                    fill={s.cam?.recording ? "#5093ff" : "rgba(255,255,255,0.18)"}
                  >
                    {s.cam?.motion && (
                      <animate
                        attributeName="r"
                        values="5;8;5"
                        dur="1.4s"
                        repeatCount="indefinite"
                      />
                    )}
                  </circle>
                </g>

                {/* Climate temperature pill */}
                {s.climateEntity && (
                  <g
                    transform={`translate(${room.x + room.w - 76}, ${
                      room.y + 16
                    })`}
                  >
                    <rect
                      width="60"
                      height="22"
                      rx="11"
                      fill="rgba(0,0,0,0.45)"
                      stroke="rgba(255,255,255,0.08)"
                    />
                    <text
                      x="30"
                      y="15"
                      textAnchor="middle"
                      fill="white"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {s.climateEntity.currentTemp.toFixed(1)}°C
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Compass */}
          <g transform="translate(740 440)" opacity="0.6">
            <circle r="14" fill="none" stroke="rgba(255,255,255,0.2)" />
            <text
              y="-2"
              textAnchor="middle"
              fill="white"
              fontSize="9"
              fontWeight="700"
            >
              N
            </text>
            <line x1="0" y1="-10" x2="0" y2="-4" stroke="white" strokeWidth="1.2" />
          </g>
        </svg>

        {/* Floating quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute right-4 top-4 hidden flex-col items-end gap-1 sm:flex"
        >
          <div className="pill bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            <Wifi size={12} /> All Devices Online
          </div>
        </motion.div>
      </div>

      {/* Room cards under floor plan */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {ROOMS.map((r) => {
          const s = stateFor(r.id);
          return (
            <button
              key={r.id}
              onClick={() => nav(r.href)}
              className="card card-hover group flex items-center justify-between gap-3 p-3 text-left"
            >
              <div className="flex items-center gap-3">
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl border"
                  style={{
                    background:
                      s.onCount > 0
                        ? `linear-gradient(135deg, ${s.tone}33, ${s.tone}11)`
                        : "rgba(255,255,255,0.04)",
                    borderColor:
                      s.onCount > 0 ? `${s.tone}55` : "rgba(255,255,255,0.06)",
                  }}
                >
                  <Lightbulb
                    size={18}
                    className={s.onCount > 0 ? "text-white" : "text-ink-300"}
                  />
                </div>
                <div>
                  <div className="text-[13.5px] font-medium text-white">{r.label}</div>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-300">
                    <span className="inline-flex items-center gap-1">
                      <ThermometerSun size={11} /> {s.climateEntity?.currentTemp.toFixed(1)}°C
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Camera size={11} />{" "}
                      {s.cam?.recording ? "Rec" : s.cam?.online ? "Live" : "Off"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-[11px] text-ink-300 opacity-0 transition group-hover:opacity-100">
                Open →
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-2 py-1">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} /> {label}
    </span>
  );
}
