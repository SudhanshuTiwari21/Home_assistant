import ClimateCard from "../components/ClimateCard";
import SectionHeader from "../components/SectionHeader";
import { useHA } from "../store";

export default function Climate() {
  const climate = useHA((s) => s.climate);
  const avg = (
    climate.reduce((a, c) => a + c.currentTemp, 0) / climate.length
  ).toFixed(1);
  const avgHum = Math.round(
    climate.reduce((a, c) => a + c.humidity, 0) / climate.length
  );
  const onCount = climate.filter((c) => c.on).length;

  return (
    <div className="space-y-5">
      <div className="card grid grid-cols-1 gap-4 p-4 sm:grid-cols-3">
        <Stat label="Average Temp" value={`${avg}°C`} hint="across rooms" />
        <Stat label="Avg Humidity" value={`${avgHum}%`} hint="comfort zone" />
        <Stat
          label="Active Units"
          value={`${onCount}/${climate.length}`}
          hint="running now"
        />
      </div>

      <SectionHeader eyebrow="Climate Control" title="All thermostats" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {climate.map((c) => (
          <ClimateCard key={c.id} climate={c} />
        ))}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
      <div className="text-[11px] uppercase tracking-[0.2em] text-ink-400">
        {label}
      </div>
      <div className="heading mt-1 text-2xl">{value}</div>
      <div className="text-[11px] text-ink-400">{hint}</div>
    </div>
  );
}
