import { Code, Info, Palette, Server, ShieldCheck } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-5">
      <div className="card p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent-500/15 text-accent-200">
            <Info size={18} />
          </div>
          <div>
            <div className="heading text-lg">Aurora Home — Demo Build</div>
            <div className="text-[12.5px] text-ink-300">
              A polished web demo of a Home Assistant dashboard with mocked data.
              All controls are interactive and update in real time.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <SettingGroup
          icon={<Server size={16} />}
          title="Integrations (mocked)"
          rows={[
            ["Hue / Zigbee2MQTT", "7 lights connected"],
            ["Generic Thermostat", "3 climate zones"],
            ["Generic Camera", "3 RTSP streams"],
            ["Weather (Open-Meteo)", "Bengaluru"],
          ]}
        />
        <SettingGroup
          icon={<Palette size={16} />}
          title="Theme"
          rows={[
            ["Mode", "Dark · Aurora"],
            ["Accent", "Electric Blue"],
            ["Density", "Comfortable"],
            ["Animations", "On"],
          ]}
        />
        <SettingGroup
          icon={<ShieldCheck size={16} />}
          title="Security"
          rows={[
            ["Two-factor", "Enabled"],
            ["Trusted networks", "Home Wi-Fi"],
            ["Camera retention", "7 days"],
            ["Encrypted backups", "Daily 03:00"],
          ]}
        />
        <SettingGroup
          icon={<Code size={16} />}
          title="Project"
          rows={[
            ["Stack", "React · TS · Vite · Tailwind"],
            ["Routing", "React Router"],
            ["State", "Zustand"],
            ["Animations", "Framer Motion"],
          ]}
        />
      </div>

      <div className="card p-5 text-[12.5px] text-ink-300">
        <div className="heading mb-2 text-base text-white">
          Hand-off note
        </div>
        <p>
          Mock data lives in <code className="rounded bg-white/5 px-1 py-0.5">src/store.ts</code>.
          Each device class (lights, climate, cameras) has its own typed entity,
          and the same actions you'd call against a real Home Assistant
          instance — <code className="rounded bg-white/5 px-1 py-0.5">toggleLight</code>,{" "}
          <code className="rounded bg-white/5 px-1 py-0.5">setTargetTemp</code>,{" "}
          <code className="rounded bg-white/5 px-1 py-0.5">toggleCameraRecording</code> — are
          wired into the UI. Replace the store with calls to{" "}
          <code className="rounded bg-white/5 px-1 py-0.5">home-assistant-js-websocket</code>{" "}
          to point this UI at a live HA instance.
        </p>
      </div>
    </div>
  );
}

function SettingGroup({
  icon,
  title,
  rows,
}: {
  icon: React.ReactNode;
  title: string;
  rows: Array<[string, string]>;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 text-ink-200">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.05]">
          {icon}
        </div>
        <div className="heading text-[15px] text-white">{title}</div>
      </div>
      <div className="mt-3 divide-y divide-white/[0.04] rounded-xl border border-white/[0.04] bg-white/[0.02]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between px-3 py-2.5 text-[12.5px]">
            <span className="text-ink-300">{k}</span>
            <span className="text-white">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
