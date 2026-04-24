import {
  Sunrise,
  Film,
  Target,
  Moon,
  Shield,
  type LucideIcon,
} from "lucide-react";
import clsx from "clsx";
import { useHA } from "../store";
import type { SceneId } from "../types";

const ICONS: Record<string, LucideIcon> = {
  sunrise: Sunrise,
  film: Film,
  target: Target,
  moon: Moon,
  shield: Shield,
};

export default function SceneRail() {
  const scenes = useHA((s) => s.scenes);
  const apply = useHA((s) => s.applyScene);
  const active = useHA((s) => s.activeScene);

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Scenes
          </div>
          <div className="heading text-base">Quick Moods</div>
        </div>
        {active && (
          <div className="pill border border-accent-500/40 bg-accent-500/15 text-accent-200">
            Active · {scenes.find((s) => s.id === active)?.name}
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {scenes.map((s) => {
          const Icon = ICONS[s.iconKey] ?? Sunrise;
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => apply(s.id as SceneId)}
              className={clsx(
                "group relative flex flex-col items-start gap-2 overflow-hidden rounded-xl border p-3 text-left transition",
                isActive
                  ? "border-accent-500/40 bg-gradient-to-br from-accent-500/15 to-accent-700/5"
                  : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
              )}
            >
              <div
                className={clsx(
                  "grid h-9 w-9 place-items-center rounded-lg",
                  isActive ? "bg-accent-500/20 text-white" : "bg-white/[0.04] text-ink-200"
                )}
              >
                <Icon size={16} />
              </div>
              <div>
                <div className="text-[13px] font-medium text-white">{s.name}</div>
                <div className="mt-0.5 line-clamp-2 text-[11px] text-ink-400">
                  {s.description}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
