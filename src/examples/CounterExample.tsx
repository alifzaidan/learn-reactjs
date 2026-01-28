import { useState } from "react";

export default function CounterExample() {
  const [count, setCount] = useState(0);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-extrabold">Demo: Counter</div>
          <div className="text-sm text-slate-300/80">
            State berubah ketika tombol diklik.
          </div>
        </div>
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          useState
        </span>
      </div>

      <div className="h-2.5" />

      <div className="flex flex-wrap items-center gap-2">
        <button
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:border-white/20"
          onClick={() => setCount((c) => c + 1)}
        >
          Tambah
        </button>
        <button
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:border-white/20"
          onClick={() => setCount((c) => Math.max(0, c - 1))}
        >
          Kurangi
        </button>
        <button
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:border-white/20"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
        <span className="font-extrabold">Count: {count}</span>
      </div>

      <div className="mt-2 text-sm text-slate-300/80">
        Tips: pakai updater function <code>setCount((c) =&gt; c + 1)</code>{" "}
        supaya aman dari state yang “stale”.
      </div>
    </div>
  );
}
