import { motion } from "framer-motion";
import { useState } from "react";
import { Grid2X2, LayoutGrid, ShieldCheck } from "lucide-react";
import clsx from "clsx";
import CameraCard from "../components/CameraCard";
import SectionHeader from "../components/SectionHeader";
import { useHA } from "../store";

export default function Cameras() {
  const cameras = useHA((s) => s.cameras);
  const [layout, setLayout] = useState<"grid" | "focus">("focus");
  const focused = cameras[0];
  const others = cameras.slice(1);

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="card flex flex-wrap items-center justify-between gap-3 p-4"
      >
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Security
          </div>
          <div className="heading text-lg">All Cameras</div>
          <div className="mt-0.5 text-[12px] text-ink-300">
            {cameras.length} cameras · {cameras.filter((c) => c.recording).length} recording
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="pill border border-emerald-500/30 bg-emerald-500/10 text-emerald-200">
            <ShieldCheck size={12} /> All systems normal
          </div>
          <div className="flex items-center rounded-xl border border-white/[0.06] bg-white/[0.03] p-1">
            <button
              onClick={() => setLayout("focus")}
              className={clsx(
                "btn h-8 px-2 text-[11px]",
                layout === "focus" ? "bg-white/10 text-white" : "text-ink-300"
              )}
            >
              <LayoutGrid size={13} /> Focus
            </button>
            <button
              onClick={() => setLayout("grid")}
              className={clsx(
                "btn h-8 px-2 text-[11px]",
                layout === "grid" ? "bg-white/10 text-white" : "text-ink-300"
              )}
            >
              <Grid2X2 size={13} /> Grid
            </button>
          </div>
        </div>
      </motion.div>

      {layout === "focus" ? (
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 xl:col-span-8">
            <SectionHeader eyebrow="Main feed" title={focused.name} />
            <CameraCard cam={focused} large />
          </div>
          <div className="col-span-12 xl:col-span-4">
            <SectionHeader eyebrow="Other feeds" title="Live thumbnails" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1">
              {others.map((c) => (
                <CameraCard key={c.id} cam={c} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cameras.map((c) => (
            <CameraCard key={c.id} cam={c} large />
          ))}
        </div>
      )}
    </div>
  );
}
