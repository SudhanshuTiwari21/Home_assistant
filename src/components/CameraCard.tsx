import { Camera, Circle, Maximize2, Mic, Volume2, Wifi } from "lucide-react";
import clsx from "clsx";
import type { CameraEntity } from "../types";
import { useHA } from "../store";

export default function CameraCard({
  cam,
  large = false,
}: {
  cam: CameraEntity;
  large?: boolean;
}) {
  const toggle = useHA((s) => s.toggleCameraRecording);

  return (
    <div className="card group relative overflow-hidden p-0">
      <div
        className={clsx(
          "relative w-full overflow-hidden",
          large ? "aspect-[16/9]" : "aspect-[4/3]"
        )}
      >
        <img
          src={cam.thumbnail}
          alt={cam.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
        {/* Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        {/* Scanlines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)",
          }}
        />
        {/* Top bar */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
          <div className="pill bg-black/40 text-white border-white/10 backdrop-blur">
            <Wifi size={10} className="text-emerald-300" />
            LIVE · {cam.name}
          </div>
          {cam.recording && (
            <div className="pill bg-rose-500/20 text-rose-200 border border-rose-400/30">
              <Circle size={8} className="fill-rose-400 text-rose-400 animate-pulseSoft" />
              REC
            </div>
          )}
        </div>
        {/* Motion */}
        {cam.motion && (
          <div className="absolute left-3 top-12">
            <div className="pill bg-amber-500/25 text-amber-200 border border-amber-400/30">
              Motion detected
            </div>
          </div>
        )}
        {/* Bottom controls */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-2 p-3">
          <div className="flex items-center gap-2 text-[11px] text-white/80">
            <Camera size={12} />
            {new Date().toLocaleTimeString()}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toggle(cam.id)}
              className={clsx(
                "btn h-8 px-2 text-[11px]",
                cam.recording
                  ? "bg-rose-500/20 text-rose-100 border border-rose-400/30"
                  : "bg-white/10 text-white border border-white/10"
              )}
            >
              {cam.recording ? "Stop" : "Record"}
            </button>
            <button className="btn h-8 w-8 p-0 bg-white/10 text-white/80 border border-white/10">
              <Mic size={13} />
            </button>
            <button className="btn h-8 w-8 p-0 bg-white/10 text-white/80 border border-white/10">
              <Volume2 size={13} />
            </button>
            <button className="btn h-8 w-8 p-0 bg-white/10 text-white/80 border border-white/10">
              <Maximize2 size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
