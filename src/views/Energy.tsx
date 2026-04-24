import { useHA } from "../store";
import EnergyCard from "../components/EnergyCard";
import SectionHeader from "../components/SectionHeader";

export default function Energy() {
  const energy = useHA((s) => s.energy);
  const total = (energy.reduce((a, e) => a + e.watts, 0) / 1000).toFixed(1);
  const peak = Math.max(...energy.map((e) => e.watts));
  const peakHour = energy.find((e) => e.watts === peak)?.hour ?? "—";

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="card p-4">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Today
          </div>
          <div className="heading mt-1 text-3xl">{total} kWh</div>
          <div className="text-[12px] text-ink-300">total consumption</div>
        </div>
        <div className="card p-4">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Peak Hour
          </div>
          <div className="heading mt-1 text-3xl">{peakHour}</div>
          <div className="text-[12px] text-ink-300">{peak} W instantaneous</div>
        </div>
        <div className="card p-4">
          <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
            Estimated Cost
          </div>
          <div className="heading mt-1 text-3xl">
            ₹{(parseFloat(total) * 8).toFixed(0)}
          </div>
          <div className="text-[12px] text-ink-300">@ ₹8 per kWh</div>
        </div>
      </div>

      <SectionHeader eyebrow="Insights" title="Live consumption today" />
      <EnergyCard />

      <SectionHeader eyebrow="Breakdown" title="Top consumers" />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {[
          { name: "Living Room AC", watts: 820, share: 38 },
          { name: "Bedroom AC", watts: 560, share: 26 },
          { name: "Kitchen Appliances", watts: 410, share: 19 },
          { name: "Lighting (all rooms)", watts: 220, share: 10 },
          { name: "Other", watts: 150, share: 7 },
        ].map((row) => (
          <div key={row.name} className="card p-4">
            <div className="flex items-center justify-between text-[13.5px]">
              <span className="font-medium text-white">{row.name}</span>
              <span className="text-ink-300">{row.watts} W</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.05]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-400 to-cool-500"
                style={{ width: `${row.share}%` }}
              />
            </div>
            <div className="mt-1 text-[11px] text-ink-400">{row.share}% of total</div>
          </div>
        ))}
      </div>
    </div>
  );
}
