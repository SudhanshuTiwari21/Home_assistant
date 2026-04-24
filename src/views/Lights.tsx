import { useState } from "react";
import clsx from "clsx";
import { Power } from "lucide-react";
import LightCard from "../components/LightCard";
import SectionHeader from "../components/SectionHeader";
import { useHA } from "../store";
import type { RoomId } from "../types";

const TABS: Array<{ id: RoomId | "all"; label: string }> = [
  { id: "all", label: "All Rooms" },
  { id: "living_room", label: "Living Room" },
  { id: "bedroom", label: "Bedroom" },
  { id: "kitchen", label: "Kitchen" },
];

export default function Lights() {
  const [tab, setTab] = useState<RoomId | "all">("all");
  const lights = useHA((s) => s.lights);
  const filtered = tab === "all" ? lights : lights.filter((l) => l.room === tab);
  const onCount = filtered.filter((l) => l.on).length;

  return (
    <div className="space-y-5">
      <div className="card flex flex-wrap items-center justify-between gap-3 p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={clsx(
                "btn h-8 px-3 text-[12px]",
                tab === t.id
                  ? "bg-white/10 text-white border border-white/15"
                  : "text-ink-300 hover:text-white"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="text-[12px] text-ink-300">
          <span className="text-white">{onCount}</span> / {filtered.length} on
        </div>
      </div>

      <SectionHeader
        eyebrow="Lighting"
        title={`${filtered.length} lights`}
        right={
          <button className="btn-ghost text-[12px]">
            <Power size={13} /> Group control
          </button>
        }
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((l) => (
          <LightCard key={l.id} light={l} />
        ))}
      </div>
    </div>
  );
}
