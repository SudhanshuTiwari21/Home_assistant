import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Sofa,
  BedDouble,
  CookingPot,
  Camera,
  ThermometerSun,
  Lightbulb,
  Activity,
  Settings,
  Home as HomeIcon,
  Search,
  Bell,
} from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";
import { useHA } from "../store";
import HeaderClock from "./HeaderClock";

const NAV: Array<{ to: string; label: string; icon: ReactNode; section?: string }> = [
  { to: "/", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { to: "/living-room", label: "Living Room", icon: <Sofa size={18} />, section: "Rooms" },
  { to: "/bedroom", label: "Bedroom", icon: <BedDouble size={18} /> },
  { to: "/kitchen", label: "Kitchen", icon: <CookingPot size={18} /> },
  { to: "/lights", label: "Lights", icon: <Lightbulb size={18} />, section: "Devices" },
  { to: "/climate", label: "Climate", icon: <ThermometerSun size={18} /> },
  { to: "/cameras", label: "Cameras", icon: <Camera size={18} /> },
  { to: "/energy", label: "Energy", icon: <Activity size={18} />, section: "Insights" },
  { to: "/settings", label: "Settings", icon: <Settings size={18} /> },
];

export default function AppShell({ children }: { children: ReactNode }) {
  const lights = useHA((s) => s.lights);
  const climate = useHA((s) => s.climate);
  const cameras = useHA((s) => s.cameras);

  const lightsOn = lights.filter((l) => l.on).length;
  const climateOn = climate.filter((c) => c.on).length;
  const camerasOnline = cameras.filter((c) => c.online).length;

  return (
    <div className="relative z-10 mx-auto flex min-h-screen max-w-[1480px] gap-6 p-4 lg:p-6">
      <aside className="hidden w-[260px] shrink-0 flex-col gap-4 lg:flex">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-accent-400 to-accent-700 shadow-glow">
              <HomeIcon size={20} className="text-white" />
            </div>
            <div>
              <div className="heading text-[15px] leading-none">Aurora Home</div>
              <div className="mt-1 text-[11px] text-ink-300">
                Home Assistant · Demo
              </div>
            </div>
          </div>
        </div>

        <nav className="card flex-1 overflow-y-auto p-3">
          {NAV.map((item, i) => (
            <div key={item.to}>
              {item.section && (
                <div
                  className={clsx(
                    "px-2 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-400",
                    i === 0 && "pt-1"
                  )}
                >
                  {item.section}
                </div>
              )}
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  clsx(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition",
                    isActive
                      ? "bg-accent-500/15 text-white border border-accent-500/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                      : "text-ink-200 hover:bg-white/[0.04] hover:text-white"
                  )
                }
              >
                <span className="text-ink-300 group-hover:text-white">{item.icon}</span>
                {item.label}
              </NavLink>
            </div>
          ))}
        </nav>

        <div className="card grid grid-cols-3 gap-2 p-3 text-center">
          <Stat label="Lights" value={lightsOn} accent="warm" />
          <Stat label="Climate" value={climateOn} accent="cool" />
          <Stat label="Cams" value={camerasOnline} accent="accent" />
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col gap-5">
        <header className="card flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="hidden h-9 w-9 place-items-center rounded-xl bg-white/[0.05] sm:grid">
              <HomeIcon size={16} className="text-ink-200" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
                Welcome home
              </div>
              <div className="heading text-[15px]">Sudhanshu's Apartment</div>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2">
            <div className="hidden items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-sm text-ink-300 md:flex md:w-[280px]">
              <Search size={15} />
              <input
                placeholder="Search devices, scenes, rooms..."
                className="w-full bg-transparent placeholder:text-ink-400 focus:outline-none"
              />
              <span className="rounded-md border border-white/10 px-1.5 py-0.5 text-[10px] text-ink-300">
                ⌘K
              </span>
            </div>
            <HeaderClock />
            <button className="btn-ghost relative">
              <Bell size={16} />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-warm-500 animate-pulseSoft" />
            </button>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent-400 to-accent-700 text-[13px] font-semibold text-white">
              S
            </div>
          </div>
        </header>

        <div className="min-h-0 flex-1">{children}</div>
      </main>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent: "warm" | "cool" | "accent";
}) {
  const dot = {
    warm: "bg-warm-500",
    cool: "bg-cool-500",
    accent: "bg-accent-500",
  }[accent];
  return (
    <div className="rounded-xl bg-white/[0.03] p-2">
      <div className="flex items-center justify-center gap-1.5">
        <span className={clsx("h-1.5 w-1.5 rounded-full", dot)} />
        <span className="text-[10px] uppercase tracking-wider text-ink-400">
          {label}
        </span>
      </div>
      <div className="heading mt-0.5 text-lg">{value}</div>
    </div>
  );
}
