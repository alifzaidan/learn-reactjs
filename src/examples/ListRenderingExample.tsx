import { useMemo, useState } from "react";

type Item = {
  id: string;
  text: string;
};

function createId() {
  return Math.random().toString(16).slice(2);
}

export default function ListRenderingExample() {
  const [text, setText] = useState("");
  const [items, setItems] = useState<Item[]>([
    { id: "a1", text: "Belajar JSX" },
    { id: "b2", text: "Belajar state" },
  ]);

  const remaining = useMemo(() => items.length, [items.length]);

  function addItem() {
    const trimmed = text.trim();
    if (trimmed.length === 0) return;

    setItems((prev) => [{ id: createId(), text: trimmed }, ...prev]);
    setText("");
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-extrabold">Demo: List Rendering</div>
          <div className="text-sm text-slate-300/80">
            Gunakan key yang stabil (bukan index).
          </div>
        </div>
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          List
        </span>
      </div>

      <div className="h-2.5" />

      <div className="flex flex-wrap items-center gap-2">
        <input
          className="w-full max-w-[420px] rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tambah item..."
        />
        <button
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:border-white/20"
          onClick={addItem}
        >
          Tambah
        </button>
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          Total: {remaining}
        </span>
      </div>

      <div className="h-2.5" />

      <div className="grid gap-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[26px_1fr_auto] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs text-slate-300">
              •
            </span>
            <div>{item.text}</div>
            <button
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:border-white/20"
              onClick={() => removeItem(item.id)}
            >
              Hapus
            </button>
          </div>
        ))}
      </div>

      <div className="mt-2 text-sm text-slate-300/80">
        Alasan <code>key</code>: React perlu identitas tiap item supaya update
        DOM efisien dan tidak bikin state item “ketuker”.
      </div>
    </div>
  );
}
