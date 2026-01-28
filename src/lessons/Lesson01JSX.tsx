import CounterExample from "../examples/CounterExample";
import CodeBlock from "../components/CodeBlock";

function InlineCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-1.5 font-extrabold">{title}</div>
      <div className="text-sm text-slate-300/80">{children}</div>
    </div>
  );
}

export default function Lesson01JSX() {
  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        01 — JSX & Komponen
      </h1>
      <p className="text-slate-300/80">
        JSX itu sintaks yang terlihat seperti HTML, tapi sebenarnya adalah
        JavaScript expression. React akan mengubah JSX menjadi pemanggilan
        fungsi (createElement) yang menghasilkan “deskripsi UI”.
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        <InlineCard title="Konsep inti">
          Komponen = fungsi yang mengembalikan JSX. React akan memanggil fungsi
          itu setiap kali perlu render ulang.
        </InlineCard>
        <InlineCard title="Aturan penting">
          Komponen harus pure (sebisa mungkin): hasil render ditentukan oleh
          props + state, bukan efek samping.
        </InlineCard>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Props singkat</div>
        <p className="mt-2 text-slate-300/80">
          Props adalah input dari parent ke child. Props bersifat read-only
          (tidak boleh diubah langsung).
        </p>
        <div className="mt-3">
          <CodeBlock
            title="Contoh props"
            code={`function Hello({ name }: { name: string }) {
  return <div>Halo, {name}</div>;
}

export default function App() {
  return <Hello name="Alif" />;
}`}
          />
        </div>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Contoh JSX yang sering dipakai</div>
        <div className="h-2.5" />
        <CodeBlock
          title="Conditional rendering"
          subtitle="Render beda UI berdasarkan kondisi"
          code={`export function Status({ isOnline }: { isOnline: boolean }) {
  return <div>{isOnline ? "Online" : "Offline"}</div>;
}`}
        />
        <div className="h-3" />
        <CodeBlock
          title="Render list (map + key)"
          subtitle="Key harus stabil (id), jangan pakai index kalau bisa berubah"
          code={`type Item = { id: string; text: string };

export function List({ items }: { items: Item[] }) {
  return (
    <ul>
      {items.map((it) => (
        <li key={it.id}>{it.text}</li>
      ))}
    </ul>
  );
}`}
        />
      </div>

      <div className="h-3" />

      <CounterExample />

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Checkpoint</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>JSX itu ekspresi JavaScript, bukan string HTML.</li>
          <li>Komponen adalah fungsi yang mengembalikan JSX.</li>
          <li>Props itu input dan read-only.</li>
        </ul>
      </div>
    </div>
  );
}
