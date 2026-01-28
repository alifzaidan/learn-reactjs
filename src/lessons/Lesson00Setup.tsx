export default function Lesson00Setup() {
  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        00 — Setup & Cara Menjalankan
      </h1>
      <p className="text-slate-300/80">
        Tujuan bab ini: memastikan semua orang bisa menjalankan project, paham
        struktur folder penting, dan tahu alur belajar modul.
      </p>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Yang perlu diinstall (di komputer)</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            Node.js (disarankan versi LTS). Cek dengan <code>node -v</code>.
          </li>
          <li>
            npm (biasanya ikut terinstall bersama Node). Cek dengan
            <code> npm -v</code>.
          </li>
          <li>
            (Opsional) VS Code + extension: ESLint, Tailwind CSS IntelliSense.
          </li>
        </ul>

        <div className="mt-3 text-sm text-slate-300/80">
          Catatan: dependency React/Router/Tailwind sudah ada di
          <code> package.json</code> dan akan terinstall saat kamu menjalankan
          <code> npm install</code>.
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Langkah menjalankan</div>
        <ol className="mt-2 list-decimal pl-5 text-slate-200">
          <li>
            Install dependency: <code>npm install</code>
          </li>
          <li>
            Jalankan dev server: <code>npm run dev</code>
          </li>
          <li>
            Buka URL yang muncul (biasanya <code>http://localhost:5173</code>)
          </li>
        </ol>

        <div className="mt-3 rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-slate-200">
          <div className="font-extrabold">Perintah berguna</div>
          <ul className="mt-2 list-disc pl-5">
            <li>
              Build production: <code>npm run build</code>
            </li>
            <li>
              Preview hasil build: <code>npm run preview</code>
            </li>
          </ul>
        </div>

        <div className="mt-3 text-sm text-slate-300/80">
          Kalau Tailwind belum terlihat: stop dev server (Ctrl+C) lalu jalankan
          lagi <code>npm run dev</code>. Perubahan di{" "}
          <code>vite.config.ts</code> butuh restart.
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Struktur folder penting</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            <code>src/main.tsx</code>: entry point React (mount ke{" "}
            <code>#root</code>)
          </li>
          <li>
            <code>src/App.tsx</code>: root component (router)
          </li>
          <li>
            <code>src/app</code>: routing + layout shell
          </li>
          <li>
            <code>src/lessons</code>: materi pembelajaran (urut)
          </li>
          <li>
            <code>src/examples</code>: komponen demo kecil
          </li>
          <li>
            <code>src/case-study</code>: studi kasus mini-app
          </li>
        </ul>
      </div>

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Checklist sebelum lanjut</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>Halaman Beranda tampil dan menu kiri bisa diklik.</li>
          <li>
            Studi kasus Task Manager bisa dipakai (tambah task, reload tetap).
          </li>
          <li>
            Kamu bisa edit salah satu file lesson dan melihat perubahan (HMR).
          </li>
        </ul>
      </div>
    </div>
  );
}
