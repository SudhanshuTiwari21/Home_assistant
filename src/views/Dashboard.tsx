import { motion } from "framer-motion";
import FloorPlan from "../components/FloorPlan";
import SceneRail from "../components/SceneRail";
import WeatherCard from "../components/WeatherCard";
import EnergyCard from "../components/EnergyCard";
import SecurityCard from "../components/SecurityCard";
import CameraCard from "../components/CameraCard";
import { useHA } from "../store";

const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: "easeOut" as const },
};

export default function Dashboard() {
  const cameras = useHA((s) => s.cameras);

  return (
    <div className="grid grid-cols-12 gap-5">
      <motion.div {...fade} className="col-span-12 xl:col-span-8">
        <FloorPlan />
      </motion.div>

      <motion.div
        {...fade}
        transition={{ ...fade.transition, delay: 0.05 }}
        className="col-span-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:col-span-4 xl:grid-cols-1"
      >
        <WeatherCard />
        <SecurityCard />
      </motion.div>

      <motion.div
        {...fade}
        transition={{ ...fade.transition, delay: 0.08 }}
        className="col-span-12"
      >
        <SceneRail />
      </motion.div>

      <motion.div
        {...fade}
        transition={{ ...fade.transition, delay: 0.12 }}
        className="col-span-12 xl:col-span-8"
      >
        <div className="card p-4">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
                Live Feeds
              </div>
              <div className="heading text-base">All Cameras</div>
            </div>
            <a
              href="/cameras"
              className="text-[12px] text-ink-300 hover:text-white"
            >
              Open camera grid →
            </a>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {cameras.map((c) => (
              <CameraCard key={c.id} cam={c} />
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        {...fade}
        transition={{ ...fade.transition, delay: 0.16 }}
        className="col-span-12 xl:col-span-4"
      >
        <EnergyCard />
      </motion.div>
    </div>
  );
}
