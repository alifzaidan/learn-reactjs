import CodeBlock from "../components/CodeBlock";

export default function Lesson00WebRecap() {
  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        00.1 — Recap Web Dasar (DOM vs React)
      </h1>
      <p className="text-slate-300/80">
        Bab ini menjembatani materi web “tradisional” (HTML/CSS/JS + DOM) ke
        cara berpikir React.
      </p>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Sebelum React</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            Kamu biasanya: query DOM → ubah text/class → handle event manual.
          </li>
          <li>
            Masalah umum: state tersebar di banyak tempat, mudah tidak sinkron.
          </li>
        </ul>
      </div>

      <div className="h-3" />

      <CodeBlock
        title="Contoh DOM manual (imperative)"
        subtitle="State disimpan di variabel, UI di-update manual"
        code={`// index.html
// <button id="inc">Tambah</button>
// <span id="count"></span>

const btn = document.querySelector("#inc");
const out = document.querySelector("#count");

let count = 0;

function render() {
  out.textContent = String(count);
}

btn.addEventListener("click", () => {
  count += 1;
  render();
});

render();`}
      />

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Dengan React</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            Kamu menulis UI sebagai fungsi dari data: <code>UI = f(state)</code>
            .
          </li>
          <li>
            React mengurus update DOM (diffing/reconciliation) saat state
            berubah.
          </li>
          <li>
            Event handling jadi deklaratif: <code>onClick</code>,{" "}
            <code>onChange</code>, dll.
          </li>
        </ul>
      </div>

      <div className="h-3" />

      <CodeBlock
        title="Contoh React (declarative)"
        subtitle="UI diturunkan dari state, React yang update DOM"
        code={`import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Tambah</button>
      <span> {count}</span>
    </div>
  );
}`}
      />

      <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Kebiasaan penting di React</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            Jangan “mengatur DOM” langsung (kecuali kasus khusus, nanti di
            hooks).
          </li>
          <li>
            State update harus immutable (buat object/array baru, bukan mutate).
          </li>
          <li>Pecah UI jadi komponen kecil: reuse + readability.</li>
        </ul>

        <div className="mt-3 text-sm text-slate-300/80">
          Kalau kamu punya materi lama, gunakan bab ini untuk “translate”
          konsepnya ke React: event → handler, DOM update → state update,
          template → JSX.
        </div>
      </div>
    </div>
  );
}
