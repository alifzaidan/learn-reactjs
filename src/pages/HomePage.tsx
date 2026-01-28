import { Link } from "react-router-dom";

import { routesMeta } from "../app/routes";

export default function HomePage() {
  const lessons = routesMeta.filter((r) => r.path !== "/");

  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">Beranda</h1>
      <p className="text-slate-300/80">
        Ini modul belajar React dari dasar menggunakan studi kasus. Kamu bisa
        mengikuti urutan menu di kiri.
      </p>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-extrabold">Cara pakai</div>
            <div className="text-slate-300/80">
              Buka chapter → baca penjelasan → coba demo komponen.
            </div>
          </div>
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
            Target: paham konsep + bisa bikin mini-app
          </span>
        </div>

        <ol className="mt-3 mb-0 list-decimal pl-5 text-slate-200">
          <li>
            Mulai dari{" "}
            <Link
              to="/lesson/00-setup"
              className="font-semibold text-cyan-300 hover:text-violet-300"
            >
              00 — Setup
            </Link>
            , lanjut ke{" "}
            <Link
              to="/lesson/00-web-recap"
              className="font-semibold text-cyan-300 hover:text-violet-300"
            >
              00.1 — Web Recap
            </Link>
            , lalu{" "}
            <Link
              to="/lesson/00-mental-model"
              className="font-semibold text-cyan-300 hover:text-violet-300"
            >
              00.2 — Mental Model
            </Link>
          </li>
          <li>
            Setelah itu masuk ke{" "}
            <Link
              to="/lesson/01-jsx"
              className="font-semibold text-cyan-300 hover:text-violet-300"
            >
              01 — JSX & Komponen
            </Link>
          </li>
          <li>
            Lanjut ke Hooks:{" "}
            <Link
              to="/lesson/02-state"
              className="font-semibold text-cyan-300 hover:text-violet-300"
            >
              useState
            </Link>{" "}
            dan{" "}
            <Link
              to="/lesson/03-effects"
              className="font-semibold text-cyan-300 hover:text-violet-300"
            >
              useEffect
            </Link>
          </li>
          <li>
            Latihan list & form di{" "}
            <Link
              to="/lesson/04-lists-forms"
              className="font-semibold text-cyan-300 hover:text-violet-300"
            >
              04
            </Link>
          </li>
          <li>
            Tutup dengan studi kasus CRUD di{" "}
            <Link
              to="/case-study/tasks"
              className="font-semibold text-cyan-300 hover:text-violet-300"
            >
              Task Manager
            </Link>
          </li>
        </ol>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="mb-2 font-extrabold">Daftar chapter</div>
        <div className="grid gap-3 md:grid-cols-2">
          {lessons.map((r) => (
            <Link
              key={r.path}
              to={r.path}
              className="block rounded-xl border border-white/10 bg-white/5 px-3 py-3 transition hover:border-white/20"
            >
              <div className="font-extrabold">{r.title}</div>
              <div className="mt-1 text-sm text-slate-300/80">
                {r.description}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Catatan</div>
        <p className="mb-0 text-slate-300/80">
          Semua contoh ada di folder <code>src/lessons</code>,{" "}
          <code>src/examples</code>, dan <code>src/case-study</code>. Silakan
          ubah kode untuk eksperimen.
        </p>
      </div>
    </div>
  );
}
