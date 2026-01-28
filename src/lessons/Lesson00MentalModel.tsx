import CodeBlock from "../components/CodeBlock";

export default function Lesson00MentalModel() {
  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        00.2 — Mental Model React (Render, State, Effect)
      </h1>
      <p className="text-slate-300/80">
        Bab ini menjelaskan “cara kerja” React yang perlu dipahami sebelum masuk
        ke JSX, state, dan effect.
      </p>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">1) Render = hitung UI</div>
        <p className="mt-2 text-slate-300/80">
          Saat render, komponen React berjalan seperti fungsi biasa: membaca
          props + state, lalu mengembalikan JSX.
        </p>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>Render sebaiknya cepat.</li>
          <li>Jangan fetch / setInterval / akses localStorage di render.</li>
        </ul>
      </div>

      <div className="h-3" />

      <CodeBlock
        title="Contoh: render harus pure"
        subtitle="Hindari side-effect (localStorage/fetch) langsung di body komponen"
        code={`// ✅ OK: render hanya hitung UI
export function Greeting({ name }: { name: string }) {
  return <h1>Halo, {name}</h1>;
}

// ❌ Jangan: side-effect saat render
export function BadExample() {
  window.localStorage.setItem("x", "y");
  return <div>Jangan seperti ini</div>;
}`}
      />

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">2) State = data yang berubah</div>
        <p className="mt-2 text-slate-300/80">
          Saat state berubah, React menjadwalkan render ulang. Ini inti
          reactivity di React.
        </p>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            Gunakan <code>setState</code> (mis. <code>useState</code>), jangan
            mutate.
          </li>
          <li>
            Jika update bergantung state sebelumnya: gunakan updater function.
          </li>
        </ul>
      </div>

      <div className="h-3" />

      <CodeBlock
        title="Contoh: state berubah → rerender"
        subtitle="Klik tombol mengubah state, React render ulang"
        code={`import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((c) => c + 1)}>
      Count: {count}
    </button>
  );
}`}
      />

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">
          3) Effect = pekerjaan setelah render
        </div>
        <p className="mt-2 text-slate-300/80">
          Effect dipakai untuk sinkronisasi dengan dunia luar: timer, fetch,
          event listener, localStorage, dsb.
        </p>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            <code>{"useEffect(() => {}, [])"}</code> jalan saat mount.
          </li>
          <li>Return function = cleanup (unsubscribe/clearInterval).</li>
        </ul>
      </div>

      <div className="h-3" />

      <CodeBlock
        title="Contoh: sync localStorage dengan useEffect"
        subtitle="Baca saat init, simpan tiap kali state berubah"
        code={`import { useEffect, useState } from "react";

const KEY = "demo.name";

export function NameBox() {
  const [name, setName] = useState(() => {
    return window.localStorage.getItem(KEY) ?? "";
  });

  useEffect(() => {
    window.localStorage.setItem(KEY, name);
  }, [name]);

  return (
    <input value={name} onChange={(e) => setName(e.target.value)} />
  );
}`}
      />

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Checkpoint cepat</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>Render itu “menggambar” UI dari data.</li>
          <li>State berubah → rerender.</li>
          <li>Effect untuk side-effect, bukan untuk membentuk UI.</li>
        </ul>
      </div>
    </div>
  );
}
