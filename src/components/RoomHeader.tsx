import { Link } from "react-router-dom";
import { ArrowLeft, Power } from "lucide-react";
import { useHA } from "../store";
import type { RoomId } from "../types";

export default function RoomHeader({
  room,
  description,
}: {
  room: RoomId;
  description: string;
}) {
  const rooms = useHA((s) => s.rooms);
  const allLights = useHA((s) => s.lights);
  const toggleAll = useHA((s) => s.toggleAllInRoom);
  const lights = allLights.filter((l) => l.room === room);
  const allOn = lights.length > 0 && lights.every((l) => l.on);

  return (
    <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-ink-200 hover:text-white"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Room
          </div>
          <div className="heading text-lg">{rooms[room].name}</div>
          <div className="mt-0.5 text-[12px] text-ink-300">{description}</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => toggleAll(room, !allOn)}
          className="btn-ghost"
        >
          <Power size={14} />
          {allOn ? "Turn all off" : "Turn all on"}
        </button>
      </div>
    </div>
  );
}
