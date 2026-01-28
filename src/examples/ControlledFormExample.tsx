import { useMemo, useState } from "react";

type FormState = {
  title: string;
  priority: "low" | "medium" | "high";
};

export default function ControlledFormExample() {
  const [form, setForm] = useState<FormState>({
    title: "",
    priority: "medium",
  });
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const isValid = useMemo(() => form.title.trim().length >= 3, [form.title]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    setSubmitted({ ...form, title: form.title.trim() });
    setForm({ title: "", priority: "medium" });
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-extrabold">Demo: Controlled Form</div>
          <div className="text-sm text-slate-300/80">
            Input diikat ke state (satu sumber kebenaran).
          </div>
        </div>
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          Form
        </span>
      </div>

      <div className="h-2.5" />

      <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="text-sm text-slate-300/80">
            Judul (min 3 karakter)
          </label>
          <input
            className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
            value={form.title}
            onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
            placeholder="Contoh: Belajar React"
          />
        </div>

        <div>
          <label className="text-sm text-slate-300/80">Priority</label>
          <select
            className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
            value={form.priority}
            onChange={(e) =>
              setForm((s) => ({
                ...s,
                priority: e.target.value as FormState["priority"],
              }))
            }
          >
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 md:col-span-2">
          <button
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold hover:border-white/20 disabled:cursor-not-allowed disabled:opacity-50"
            type="submit"
            disabled={!isValid}
          >
            Submit
          </button>
        </div>
      </form>

      {submitted ? (
        <div className="mt-3 rounded-2xl border border-white/10 bg-black/30 p-4">
          <div className="font-extrabold">Hasil submit</div>
          <div className="mt-1 text-sm text-slate-300/80">
            {submitted.title} • priority: {submitted.priority}
          </div>
        </div>
      ) : null}

      <div className="mt-2 text-sm text-slate-300/80">
        Kenapa controlled? Karena validasi, reset, dan transform data jadi
        gampang (semua lewat state).
      </div>
    </div>
  );
}
