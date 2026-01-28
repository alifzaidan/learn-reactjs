import ControlledFormExample from "../examples/ControlledFormExample";
import ListRenderingExample from "../examples/ListRenderingExample";
import CodeBlock from "../components/CodeBlock";

export default function Lesson04ListsForms() {
  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        04 — List & Form
      </h1>
      <p className="text-slate-300/80">
        Dua hal yang sering muncul di app nyata: merender data sebagai list dan
        menerima input user via form.
      </p>

      <ListRenderingExample />

      <div className="h-3" />

      <ControlledFormExample />

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Contoh kode (siap copas)</div>
        <p className="mt-2 text-slate-300/80">
          Contoh ini adalah versi minimal dari konsep yang kamu lihat di demo.
        </p>

        <CodeBlock
          title="List rendering (map + key)"
          code={`type Item = { id: string; text: string };

export function ItemList({ items }: { items: Item[] }) {
  return (
    <div>
      {items.map((it) => (
        <div key={it.id}>{it.text}</div>
      ))}
    </div>
  );
}`}
        />

        <div className="h-3" />

        <CodeBlock
          title="Controlled input + submit"
          subtitle="Satu sumber kebenaran: state"
          code={`import { useState } from "react";

export function AddItemForm({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  }

  return (
    <form onSubmit={onSubmit}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">Tambah</button>
    </form>
  );
}`}
        />
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Checklist praktek baik</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            List: gunakan <code>key</code> yang stabil (id dari data).
          </li>
          <li>Form: gunakan controlled component untuk validasi & reset.</li>
          <li>
            State berbentuk object/array: update secara immutable (pakai spread
            / map / filter).
          </li>
        </ul>
      </div>
    </div>
  );
}
