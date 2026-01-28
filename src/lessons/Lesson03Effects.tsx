import EffectClockExample from "../examples/EffectClockExample";
import CodeBlock from "../components/CodeBlock";

export default function Lesson03Effects() {
  return (
    <div>
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight">
        03 — Effect (useEffect)
      </h1>
      <p className="text-slate-300/80">
        Effect dipakai untuk “side effect”: akses API, subscription, timer,
        manipulasi DOM, dan sinkronisasi hal di luar proses render.
      </p>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Mental model</div>
        <ul className="mt-2 list-disc pl-5 text-slate-200">
          <li>
            Render = menghitung UI dari props + state (harus cepat dan tanpa
            efek samping).
          </li>
          <li>
            Effect = menjalankan pekerjaan “setelah render” (misal fetch data).
          </li>
          <li>
            Cleanup = membatalkan pekerjaan saat komponen unmount atau sebelum
            effect berikutnya.
          </li>
        </ul>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Contoh 1 — Timer + cleanup</div>
        <p className="mt-2 text-slate-300/80">
          Ini contoh paling umum: bikin interval, lalu bersihkan saat unmount.
        </p>
        <div className="mt-3">
          <CodeBlock
            title="Kode"
            code={`import { useEffect, useState } from "react";

export function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  return <div>{now.toLocaleTimeString()}</div>;
}`}
          />
        </div>
      </div>

      <div className="h-3" />

      <EffectClockExample />

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">
          Contoh 2 — Fetch data (dengan dependency)
        </div>
        <p className="mt-2 text-slate-300/80">
          Kalau ada input yang mempengaruhi data (mis. <code>userId</code>),
          taruh dia di dependency array. Gunakan <code>AbortController</code>
          agar request lama dibatalkan saat <code>userId</code> berubah.
        </p>
        <div className="mt-3">
          <CodeBlock
            title="Kode"
            code={`import { useEffect, useState } from "react";

type User = { id: number; name: string };

export function UserName({ userId }: { userId: number }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users/" + userId,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("Request failed");

        const data = (await res.json()) as User;
        setUser(data);
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError(e instanceof Error ? e.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>Empty</div>;
  return <div>Nama: {user.name}</div>;
}`}
          />
        </div>
      </div>

      <div className="h-3" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">
          Contoh 3 — Subscription (event listener) + cleanup
        </div>
        <p className="mt-2 text-slate-300/80">
          Contoh ini berguna untuk kasus seperti: listen resize, keydown,
          mousemove, atau subscribe ke library.
        </p>
        <div className="mt-3">
          <CodeBlock
            title="Kode"
            code={`import { useEffect, useState } from "react";

export function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    function onResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return <div>Lebar: {width}px</div>;
}`}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="font-extrabold">Dependency array</div>
        <p className="mb-0 mt-2 text-slate-300/80">
          <code>[]</code> = jalan 1x saat mount. <code>[a, b]</code> = jalan
          saat <code>a</code> atau <code>b</code> berubah. Tanpa dependency
          array = jalan setiap render (jarang disarankan).
        </p>
      </div>
    </div>
  );
}
