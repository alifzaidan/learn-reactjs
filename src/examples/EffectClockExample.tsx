import { useEffect, useState } from "react";

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

export default function EffectClockExample() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      window.clearInterval(id);
    };
  }, []);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-extrabold">Demo: Jam (Effect + cleanup)</div>
          <div className="text-sm text-slate-300/80">
            Timer dibuat saat mount, dibersihkan saat unmount.
          </div>
        </div>
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          useEffect
        </span>
      </div>

      <div className="h-2.5" />

      <div className="text-4xl font-black tracking-wide">{formatTime(now)}</div>

      <div className="mt-2 text-sm text-slate-300/80">
        Dependency array kosong <code>[]</code> artinya effect ini jalan 1x saat
        komponen pertama kali dirender.
      </div>
    </div>
  );
}
