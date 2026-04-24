import { motion } from "framer-motion";
import RoomHeader from "../components/RoomHeader";
import LightCard from "../components/LightCard";
import ClimateCard from "../components/ClimateCard";
import CameraCard from "../components/CameraCard";
import SectionHeader from "../components/SectionHeader";
import { useHA } from "../store";
import type { RoomId } from "../types";

const fade = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, ease: "easeOut" as const },
};

export default function RoomView({
  room,
  description,
}: {
  room: RoomId;
  description: string;
}) {
  const allLights = useHA((s) => s.lights);
  const allClimate = useHA((s) => s.climate);
  const allCameras = useHA((s) => s.cameras);
  const lights = allLights.filter((l) => l.room === room);
  const climate = allClimate.filter((c) => c.room === room);
  const cameras = allCameras.filter((c) => c.room === room);

  return (
    <div className="grid gap-5">
      <motion.div {...fade}>
        <RoomHeader room={room} description={description} />
      </motion.div>

      <div className="grid grid-cols-12 gap-5">
        <motion.div
          {...fade}
          transition={{ ...fade.transition, delay: 0.05 }}
          className="col-span-12 xl:col-span-8"
        >
          <SectionHeader eyebrow="Live View" title="Camera" />
          <div className="grid grid-cols-1 gap-4">
            {cameras.map((c) => (
              <CameraCard key={c.id} cam={c} large />
            ))}
          </div>

          <div className="mt-6">
            <SectionHeader eyebrow="Lighting" title={`${lights.length} lights in this room`} />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {lights.map((l) => (
                <LightCard key={l.id} light={l} />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          {...fade}
          transition={{ ...fade.transition, delay: 0.1 }}
          className="col-span-12 xl:col-span-4"
        >
          <SectionHeader eyebrow="Climate" title="Comfort" />
          <div className="grid gap-4">
            {climate.map((c) => (
              <ClimateCard key={c.id} climate={c} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
