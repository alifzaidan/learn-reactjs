import CodeBlock from "../components/CodeBlock";

function Step({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="font-black">{title}</div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export default function CaseStudyTasksSteps() {
  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        Studi Kasus — Task Manager (Step-by-step)
      </h1>
      <p className="text-slate-300/80">
        Halaman ini berisi potongan kode per langkah pembuatan. Tujuan utamanya:
        audience bisa copy-paste saat sesi.
      </p>

      <div className="mt-4 grid gap-3">
        <Step title="Step 1 — Definisikan tipe data (taskTypes.ts)">
          <CodeBlock
            title="src/case-study/taskTypes.ts"
            code={`export type Task = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
  priority: "low" | "medium" | "high";
};

export type TaskFilter = "all" | "active" | "done";

export function createId() {
  return Math.random().toString(16).slice(2);
}`}
          />
        </Step>

        <Step title="Step 2 — Helper localStorage (storage.ts)">
          <CodeBlock
            title="src/case-study/storage.ts"
            subtitle="Helper aman: ada try/catch + fallback"
            code={`export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}`}
          />
        </Step>

        <Step title="Step 3 — Buat custom hook (useTasks.ts)">
          <p className="text-slate-300/80">
            Kita pisahkan logic dari UI: state tasks, filter, stats, CRUD, dan
            persistence.
          </p>
          <div className="mt-3">
            <CodeBlock
              title="src/case-study/useTasks.ts"
              subtitle="Versi final (langsung jalan)"
              code={`import { useEffect, useMemo, useState } from "react";

import { readJson, writeJson } from "./storage";
import { createId, type Task, type TaskFilter } from "./taskTypes";

const STORAGE_KEY = "belajar-react.tasks.v1";

type UseTasks = {
  tasks: Task[];
  filter: TaskFilter;
  setFilter: (f: TaskFilter) => void;
  visibleTasks: Task[];
  stats: { total: number; done: number; active: number };
  addTask: (title: string, priority: Task["priority"]) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  clearDone: () => void;
};

export function useTasks(): UseTasks {
  // 1) init dari localStorage
  const [tasks, setTasks] = useState<Task[]>(() =>
    readJson<Task[]>(STORAGE_KEY, []),
  );
  const [filter, setFilter] = useState<TaskFilter>("all");

  // 2) simpan setiap tasks berubah (persistence)
  useEffect(() => {
    writeJson(STORAGE_KEY, tasks);
  }, [tasks]);

  // 3) derived data
  const visibleTasks = useMemo(() => {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.done);
      case "done":
        return tasks.filter((t) => t.done);
      default:
        return tasks;
    }
  }, [filter, tasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.done).length;
    const active = total - done;
    return { total, done, active };
  }, [tasks]);

  // 4) CRUD
  function addTask(title: string, priority: Task["priority"]) {
    const trimmed = title.trim();
    if (trimmed.length < 3) return;

    const task: Task = {
      id: createId(),
      title: trimmed,
      done: false,
      createdAt: Date.now(),
      priority,
    };

    setTasks((prev) => [task, ...prev]);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  return {
    tasks,
    filter,
    setFilter,
    visibleTasks,
    stats,
    addTask,
    toggleTask,
    removeTask,
    clearDone,
  };
}`}
            />
          </div>
        </Step>

        <Step title="Step 4 — Buat UI page (CaseStudyTasks.tsx)">
          <p className="text-slate-300/80">
            UI fokus: form tambah task, tombol filter, list rendering, tombol
            hapus, dan tombol clear done.
          </p>

          <div className="mt-3">
            <CodeBlock
              title="Kerangka minimal (paling mudah diajarin)"
              subtitle="Mulai dari ini dulu, lalu tambahkan fitur satu-satu"
              code={`import { useMemo, useState } from "react";
import { useTasks } from "./useTasks";
import type { Task } from "./taskTypes";

export default function CaseStudyTasks() {
  const { visibleTasks, filter, setFilter, addTask, toggleTask, removeTask } =
    useTasks();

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
      <h1>Task Manager</h1>

      <form onSubmit={onSubmit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Task["priority"])}
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <button type="submit" disabled={!canSubmit}>
          Tambah
        </button>
      </form>

      <div>
        <button onClick={() => setFilter("all")} disabled={filter === "all"}>
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          disabled={filter === "active"}
        >
          Active
        </button>
        <button onClick={() => setFilter("done")} disabled={filter === "done"}>
          Done
        </button>
      </div>

      <div>
        {visibleTasks.map((t) => (
          <div key={t.id}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggleTask(t.id)}
            />
            <span>{t.title}</span>
            <button onClick={() => removeTask(t.id)}>Hapus</button>
          </div>
        ))}
      </div>
    </div>
  );
}`}
            />
          </div>

          <div className="mt-3 text-sm text-slate-300/80">
            Setelah kerangka jadi, tambahkan: badge priority, stats, clear done,
            styling Tailwind, dan format tanggal.
          </div>
        </Step>

        <Step title="Step 5 — Checklist fitur (untuk urutan demo)">
          <ul className="list-disc pl-5 text-slate-200">
            <li>(A) UI minimal: input + tombol tambah + list tampil.</li>
            <li>(B) Toggle done (checkbox) + hapus item.</li>
            <li>(C) Filter all/active/done.</li>
            <li>
              (D) Persistence localStorage via <code>useEffect</code>.
            </li>
            <li>(E) Polishing: priority, stats, clear done, UI Tailwind.</li>
          </ul>
        </Step>
      </div>
    </div>
  );
}
