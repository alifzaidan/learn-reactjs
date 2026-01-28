import CounterExample from "../examples/CounterExample";
import CodeBlock from "../components/CodeBlock";

export default function Lesson02State() {
  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        02 — State (useState)
      </h1>
      <p className="text-slate-300/80">
        State adalah data internal komponen yang bisa berubah seiring interaksi.
        Ketika state berubah, React akan render ulang.
      </p>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Pola umum</div>
        <div className="mt-3">
          <CodeBlock
            title="Pola useState"
            code={`const [value, setValue] = useState(initialValue)

// update langsung
setValue(nextValue)

// update dari state sebelumnya (lebih aman)
setValue(prev => compute(prev))`}
          />
        </div>
      </div>

      <div className="h-3" />

      <CounterExample />

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Kenapa updater function penting?</div>
        <p className="mb-0 mt-2 text-slate-300/80">
          Karena setState bisa dibatch (digabung) oleh React. Kalau kamu update
          beberapa kali berurutan berdasarkan nilai lama, gunakan bentuk
          <code>setX((prev) =&gt; ...)</code> agar selalu memakai state terbaru.
        </p>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Contoh update immutable</div>
        <p className="mt-2 text-slate-300/80">
          Kalau state berbentuk object/array, jangan di-mutate. Buat versi baru.
        </p>

        <CodeBlock
          title="Object (spread)"
          code={`type Profile = { name: string; age: number };

const [profile, setProfile] = useState<Profile>({ name: "Alif", age: 20 });

// ✅ benar
setProfile((p) => ({ ...p, age: p.age + 1 }));

// ❌ salah (mutate)
// profile.age += 1; setProfile(profile);`}
        />

        <div className="h-3" />

        <CodeBlock
          title="Array (map/filter)"
          code={`type Todo = { id: string; text: string; done: boolean };

const [todos, setTodos] = useState<Todo[]>([]);

// tambah item
setTodos((prev) => [{ id: "1", text: "Belajar", done: false }, ...prev]);

// toggle done
setTodos((prev) =>
  prev.map((t) => (t.id === "1" ? { ...t, done: !t.done } : t)),
);

// hapus item
setTodos((prev) => prev.filter((t) => t.id !== "1"));`}
        />
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Checkpoint</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>State memicu rerender.</li>
          <li>Jangan ubah state langsung (mutate).</li>
          <li>
            Pakai updater function untuk update yang bergantung state lama.
          </li>
        </ul>
      </div>
    </div>
  );
}
