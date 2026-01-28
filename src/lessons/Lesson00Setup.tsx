import { Link } from "react-router-dom";

import CodeBlock from "../components/CodeBlock";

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
        <div className="font-extrabold">
          2. Persiapan Lingkungan (Wajib Install)
        </div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            Node.js (disarankan versi LTS). Cek dengan <code>node -v</code>.
          </li>
          <li>
            Salah satu package manager: NPM / PNPM / Yarn. (Biasanya npm sudah
            ikut terinstall bersama Node.)
          </li>
          <li>
            (Opsional) VS Code + extension: ESLint, Tailwind CSS IntelliSense.
          </li>
        </ul>

        <div className="mt-3">
          <CodeBlock
            title="Cek instalasi"
            subtitle="Jalankan di Terminal"
            code={`node -v\n\n# pilih salah satu\nnpm -v\npnpm -v\nyarn -v`}
          />
        </div>

        <div className="mt-3 text-sm text-slate-300/80">
          Catatan: dependency React/Router/Tailwind sudah ada di
          <code> package.json</code> dan akan terinstall saat kamu menjalankan
          <code> npm install</code>.
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">
          3. Membuat Project React (Vite — Recommended)
        </div>
        <p className="mb-0 mt-2 text-slate-300/80">
          Modul ini dibuat dengan Vite + React + TypeScript. Kalau kamu mau
          bikin project baru dari nol (bukan clone repo ini), pakai perintah di
          bawah.
        </p>

        <div className="mt-3">
          <CodeBlock
            title="Buat project React + TypeScript"
            code={`npm create vite@latest my-app -- --template react-ts\n\ncd my-app\nnpm install\nnpm run dev`}
          />
        </div>

        <div className="mt-3 text-slate-300/80">
          <div className="font-extrabold text-slate-200">Apa itu Vite?</div>
          <ul className="mt-2 list-disc pl-5 text-slate-300/80">
            <li>
              Vite adalah build tool + dev server modern untuk frontend (React,
              Vue, Svelte, dll).
            </li>
            <li>
              Vite bikin pengalaman develop lebih cepat (start cepat, HMR
              cepat).
            </li>
            <li>
              Di dokumentasi resmi React (react.dev), Create React App (CRA)
              sudah tidak direkomendasikan untuk project baru; React sekarang
              mendorong tool modern seperti Vite / Next.js / Remix.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">
          Tambahan: Instal Router & Tailwind (seperti di modul ini)
        </div>
        <p className="mb-0 mt-2 text-slate-300/80">
          Kalau kamu bikin project baru dari template Vite, ini perintah yang
          dipakai untuk menambah React Router dan Tailwind CSS (versi v4).
        </p>

        <div className="mt-3">
          <CodeBlock
            title="Install React Router"
            subtitle="Dependency routing"
            code={`npm i react-router-dom`}
          />
        </div>

        <div className="mt-3">
          <CodeBlock
            title="Install Tailwind (v4) + Vite plugin"
            subtitle="Dev dependency styling"
            code={`npm i -D tailwindcss @tailwindcss/vite\n\n# (opsional, kalau belum ada)\nnpm i -D postcss autoprefixer`}
          />
        </div>

        <div className="mt-3 text-sm text-slate-300/80">
          Setelah install, biasanya kamu perlu restart dev server (
          <code>Ctrl + C</code> lalu <code>npm run dev</code>), apalagi kalau
          mengubah <code>vite.config.ts</code>.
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
        <div className="font-extrabold">
          4. Struktur Folder React (Versi Praktis)
        </div>
        <p className="mb-0 mt-2 text-slate-300/80">
          Browser membuka <code>index.html</code>, lalu React “nempel” ke elemen
          <code> &lt;div id=&quot;root&quot; /&gt;</code>. Dari situ, file entry
          point
          <code> main.tsx</code> merender komponen utama <code>App</code>.
        </p>

        <div className="mt-3">
          <CodeBlock
            title="Struktur umum"
            code={`index.html\nsrc/\n  assets/\n  components/\n  pages/\n  App.tsx\n  main.tsx\n  index.css`}
          />
        </div>

        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            <code>index.html</code>: punya <code>#root</code> sebagai “wadah”
            UI.
          </li>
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
          <li>
            <code>src/index.css</code>: styling global (di-import oleh
            <code> main.tsx</code>).
          </li>
        </ul>
      </div>

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Penerapan Routing di project ini</div>
        <p className="mb-0 mt-2 text-slate-300/80">
          Routing dibuat pakai <code>createBrowserRouter</code> dan dipasang via
          <code>RouterProvider</code>. Semua halaman ada di{" "}
          <code>src/app/router.tsx</code>.
        </p>

        <div className="mt-3">
          <CodeBlock
            title="Router (src/app/router.tsx)"
            code={`import { createBrowserRouter } from "react-router-dom";\n\nimport Layout from "./Layout";\nimport HomePage from "../pages/HomePage";\n\nexport const router = createBrowserRouter([\n  {\n    element: <Layout />,\n    children: [\n      { path: "/", element: <HomePage /> },\n      // ...lesson & case-study routes\n    ],\n  },\n]);`}
          />
        </div>

        <div className="mt-3">
          <CodeBlock
            title="Pasang RouterProvider (src/App.tsx)"
            code={`import { RouterProvider } from "react-router-dom";\nimport { router } from "./app/router";\n\nexport default function App() {\n  return <RouterProvider router={router} />;\n}`}
          />
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Penerapan Tailwind di project ini</div>
        <p className="mb-0 mt-2 text-slate-300/80">
          Tailwind v4 dipakai lewat plugin Vite + import Tailwind di
          <code>src/index.css</code>. Setelah itu kamu bisa pakai utility class
          di <code>className</code>.
        </p>

        <div className="mt-3">
          <CodeBlock
            title="Vite plugin (vite.config.ts)"
            code={`import { defineConfig } from "vite";\nimport react from "@vitejs/plugin-react";\nimport tailwindcss from "@tailwindcss/vite";\n\nexport default defineConfig({\n  plugins: [react(), tailwindcss()],\n});`}
          />
        </div>

        <div className="mt-3">
          <CodeBlock
            title="Import Tailwind (src/index.css)"
            code={`@import "tailwindcss";\n\n/* lalu bebas pakai utility class di komponen */`}
          />
        </div>
      </div>

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">
          5–14. Roadmap Materi (Klik untuk lanjut)
        </div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            <Link className="underline hover:opacity-90" to="/lesson/01-jsx">
              JSX, Component, Props
            </Link>
          </li>
          <li>
            <Link className="underline hover:opacity-90" to="/lesson/02-state">
              State (useState) + event handling
            </Link>
          </li>
          <li>
            <Link
              className="underline hover:opacity-90"
              to="/lesson/03-effects"
            >
              useEffect & lifecycle (side effects, cleanup)
            </Link>
          </li>
          <li>
            <Link
              className="underline hover:opacity-90"
              to="/lesson/04-lists-forms"
            >
              Conditional rendering, list & key, styling, form handling
            </Link>
          </li>
        </ul>

        <div className="mt-3 text-sm text-slate-300/80">
          Kalau kamu butuh ringkasan cepat (1 slide), pakai bullet di atas.
          Kalau mau bisa ngetik sendiri, ikuti urutan lessonnya.
        </div>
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
