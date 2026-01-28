import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useTasks } from "./useTasks";
import type { Task } from "./taskTypes";

function formatDate(ts: number) {
  return new Intl.DateTimeFormat("id-ID", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ts));
}

function PriorityBadge({ priority }: { priority: Task["priority"] }) {
  const className =
    priority === "high"
      ? "bg-red-400/15 text-red-100 border-red-300/20"
      : priority === "low"
        ? "bg-emerald-300/15 text-emerald-100 border-emerald-200/20"
        : "bg-cyan-300/15 text-cyan-100 border-cyan-200/20";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs ${className}`}
    >
      {priority}
    </span>
  );
}

function buttonClass(isActive?: boolean) {
  return [
    "rounded-lg border px-3 py-2 text-sm font-semibold transition",
    isActive
      ? "border-violet-400/70 bg-violet-500/15"
      : "border-white/10 bg-white/5 hover:border-white/20",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ].join(" ");
}

export default function CaseStudyTasks() {
  const {
    visibleTasks,
    stats,
    filter,
    setFilter,
    addTask,
    toggleTask,
    removeTask,
    clearDone,
  } = useTasks();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("medium");

  const canSubmit = useMemo(() => title.trim().length >= 3, [title]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    addTask(title, priority);
    setTitle("");
    setPriority("medium");
  }

  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        Studi Kasus — Task Manager
      </h1>
      <p className="text-slate-300/80">
        Target: membuat fitur CRUD sederhana dengan konsep yang sudah
        dipelajari: state, list rendering, form controlled, effect untuk
        persistence, dan pemisahan logic lewat custom hook.
      </p>

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-extrabold">Butuh potongan kode?</div>
            <div className="text-sm text-slate-300/80">
              Buka versi step-by-step untuk copy-paste per langkah.
            </div>
          </div>
          <Link
            to="/case-study/tasks-steps"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-cyan-300 hover:border-white/20 hover:text-violet-300"
          >
            Buka Step-by-step →
          </Link>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-black">Ringkasan</div>
            <div className="text-sm text-slate-300/80">
              Total: {stats.total} • Active: {stats.active} • Done: {stats.done}
            </div>
          </div>
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
            Persisted: localStorage
          </span>
        </div>

        <div className="h-2.5" />

        <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="text-sm text-slate-300/80">
              Task title (min 3 karakter)
            </label>
            <input
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Buat modul React"
            />
          </div>

          <div>
            <label className="text-sm text-slate-300/80">Priority</label>
            <select
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Task["priority"])}
            >
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 md:col-span-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFilter("all")}
                disabled={filter === "all"}
                className={buttonClass(filter === "all")}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilter("active")}
                disabled={filter === "active"}
                className={buttonClass(filter === "active")}
              >
                Active
              </button>
              <button
                type="button"
                onClick={() => setFilter("done")}
                disabled={filter === "done"}
                className={buttonClass(filter === "done")}
              >
                Done
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="submit"
                disabled={!canSubmit}
                className={buttonClass()}
              >
                Tambah Task
              </button>
              <button
                type="button"
                onClick={clearDone}
                disabled={stats.done === 0}
                className={buttonClass()}
              >
                Hapus yang Done
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="mb-2 font-black">Daftar task</div>

        {visibleTasks.length === 0 ? (
          <div className="text-slate-300/80">
            Tidak ada task untuk filter ini.
          </div>
        ) : (
          <div className="grid gap-2">
            {visibleTasks.map((t) => (
              <div
                key={t.id}
                className="grid grid-cols-[26px_1fr_auto] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
              >
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggleTask(t.id)}
                />

                <div>
                  <div
                    className={
                      t.done
                        ? "font-extrabold line-through text-slate-400"
                        : "font-extrabold"
                    }
                  >
                    {t.title}
                  </div>
                  <div className="mt-1 text-xs text-slate-300/80">
                    <PriorityBadge priority={t.priority} />{" "}
                    <span className="ml-2 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                      {formatDate(t.createdAt)}
                    </span>
                  </div>
                </div>

                <button
                  className={buttonClass()}
                  onClick={() => removeTask(t.id)}
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-2 text-sm text-slate-300/80">
          Coba: buat 3 task, tandai done, ubah filter, reload halaman (data
          tetap).
        </div>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-black">Struktur yang dipakai</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            UI page: <code>src/case-study/CaseStudyTasks.tsx</code>
          </li>
          <li>
            Logic: <code>src/case-study/useTasks.ts</code> (custom hook)
          </li>
          <li>
            Persistence: <code>src/case-study/storage.ts</code> (localStorage)
          </li>
          <li>
            Tipe data: <code>src/case-study/taskTypes.ts</code>
          </li>
        </ul>
      </div>
    </div>
  );
}
