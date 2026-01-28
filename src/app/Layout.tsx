import { NavLink, Outlet } from "react-router-dom";

import { routesMeta, sectionOrder, type RouteMeta } from "./routes";
import ThemeToggle from "../components/ThemeToggle";

function getNavLinkClass(isActive: boolean) {
  return [
    "block rounded-xl border px-3 py-2 text-sm font-semibold transition",
    "bg-(--panel) hover:border-(--border-strong) border-(--border)",
    isActive ? "border-violet-400/70 bg-violet-500/15" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function groupBySection(items: RouteMeta[]) {
  const grouped = new Map<RouteMeta["section"], RouteMeta[]>();
  for (const section of sectionOrder) grouped.set(section, []);

  for (const item of items) {
    const bucket = grouped.get(item.section) ?? [];
    bucket.push(item);
    grouped.set(item.section, bucket);
  }

  return grouped;
}

export default function Layout() {
  const grouped = groupBySection(routesMeta);

  return (
    <div className="min-h-dvh grid grid-cols-1 md:grid-cols-[280px_1fr] bg-(--bg) text-(--fg)">
      <aside className="md:sticky md:top-0 md:h-dvh border-b md:border-b-0 md:border-r border-(--border) bg-linear-to-b from-(--panel) to-transparent p-4">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="text-[15px] font-extrabold tracking-tight">
            Belajar React (Dasar → Studi Kasus)
          </div>
          <ThemeToggle />
        </div>

        <div className="text-sm muted">
          Jan 27, 2026 • Vite + React + TypeScript
        </div>

        {sectionOrder.map((section) => {
          const items = grouped.get(section) ?? [];
          if (items.length === 0) return null;

          return (
            <div key={section}>
              <div className="mb-2 mt-4 text-xs uppercase tracking-widest muted">
                {section}
              </div>
              <div className="flex flex-col gap-2">
                {items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) => getNavLinkClass(isActive)}
                    end={item.path === "/"}
                  >
                    {item.title}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        })}
      </aside>

      <main className="p-6 md:p-7">
        <div className="mx-auto w-full max-w-4xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
