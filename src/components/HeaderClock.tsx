import { useEffect, useState } from "react";

export default function HeaderClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString([], {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  return (
    <div className="hidden rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-right md:block">
      <div className="text-[12.5px] font-semibold leading-none text-white">
        {time}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-wider text-ink-400">
        {date}
      </div>
    </div>
  );
}
